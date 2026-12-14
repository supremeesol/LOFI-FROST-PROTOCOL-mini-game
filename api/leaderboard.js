const crypto = require('node:crypto');

const MODES = new Set(['waves', 'vault', 'cave', 'bombs']);
const MAX_SCORE = 10000000;
const CHALLENGE_TTL_SECONDS = 300;
const ALLOWED_ORIGINS = new Set([
  'https://lofifrost.vercel.app',
  'https://lofifrost.fun',
  'https://www.lofifrost.fun',
]);

let cachedDatabaseUrl = '';
let cachedSql = null;
let schemaReady = null;

function reply(res, status, body) {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(status).json(body);
}

async function database() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;
  if (connectionString !== cachedDatabaseUrl) {
    const { neon } = await import('@neondatabase/serverless');
    cachedSql = neon(connectionString);
    cachedDatabaseUrl = connectionString;
    schemaReady = null;
  }
  if (!schemaReady) {
    schemaReady = (async () => {
      await cachedSql`
        CREATE TABLE IF NOT EXISTS lofi_leaderboard_scores (
          mode TEXT NOT NULL CHECK (mode IN ('waves', 'vault', 'cave', 'bombs')),
          address TEXT NOT NULL,
          score BIGINT NOT NULL CHECK (score >= 0),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (mode, address)
        )
      `;
      await cachedSql`CREATE INDEX IF NOT EXISTS lofi_leaderboard_rank_idx ON lofi_leaderboard_scores (mode, score DESC, address ASC)`;
      await cachedSql`
        CREATE TABLE IF NOT EXISTS lofi_leaderboard_challenges (
          mode TEXT NOT NULL CHECK (mode IN ('waves', 'vault', 'cave', 'bombs')),
          address TEXT NOT NULL,
          message TEXT NOT NULL,
          expires_at TIMESTAMPTZ NOT NULL,
          PRIMARY KEY (mode, address)
        )
      `;
    })().catch(error => {
      schemaReady = null;
      throw error;
    });
  }
  await schemaReady;
  return cachedSql;
}

function normalizeInput(body) {
  const mode = String(body && body.mode || '');
  const address = String(body && body.address || '').toLowerCase();
  const score = Number(body && body.score);
  if (!MODES.has(mode)) throw Object.assign(new Error('Unknown game mode.'), { status: 400 });
  if (!/^0x[0-9a-f]{64}$/.test(address)) throw Object.assign(new Error('Invalid Sui address.'), { status: 400 });
  if (!Number.isSafeInteger(score) || score < 1 || score > MAX_SCORE) {
    throw Object.assign(new Error('Score is outside the allowed range.'), { status: 400 });
  }
  return { mode, address, score };
}

async function topScores(sql, mode) {
  return sql`
    SELECT address, score::TEXT AS score
    FROM lofi_leaderboard_scores
    WHERE mode = ${mode}
    ORDER BY score DESC, address ASC
    LIMIT 25
  `;
}

module.exports = async function leaderboard(req, res) {
  const origin = req.headers.origin;
  if (origin && !ALLOWED_ORIGINS.has(origin) && process.env.NODE_ENV === 'production') {
    return reply(res, 403, { error: 'This origin is not allowed.' });
  }
  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return reply(res, 405, { error: 'Method not allowed.' });
  }

  try {
    const sql = await database();
    if (!sql) return reply(res, 503, { error: 'Leaderboard database is not configured yet.' });

    if (req.method === 'GET') {
      const mode = String((req.query || {}).mode || 'waves');
      if (!MODES.has(mode)) return reply(res, 400, { error: 'Unknown game mode.' });
      const entries = await topScores(sql, mode);
      return reply(res, 200, {
        mode,
        entries: entries.map((entry, index) => ({ rank: index + 1, address: entry.address, score: Number(entry.score) })),
      });
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const { mode, address, score } = normalizeInput(body);

    if (body.action === 'challenge') {
      const nonce = crypto.randomBytes(24).toString('hex');
      const issuedAt = new Date().toISOString();
      const message = [
        'LOFI: FROST PROTOCOL — LEADERBOARD SCORE',
        'Website: https://lofifrost.fun',
        `Wallet: ${address}`,
        `Mode: ${mode}`,
        `Score: ${score}`,
        `Issued: ${issuedAt}`,
        `Nonce: ${nonce}`,
        'This signature confirms this wallet submitted this score. It does not authorize a transaction.',
      ].join('\n');
      await sql`
        INSERT INTO lofi_leaderboard_challenges (mode, address, message, expires_at)
        VALUES (${mode}, ${address}, ${message}, NOW() + (${CHALLENGE_TTL_SECONDS} * INTERVAL '1 second'))
        ON CONFLICT (mode, address) DO UPDATE
        SET message = EXCLUDED.message, expires_at = EXCLUDED.expires_at
      `;
      return reply(res, 200, { message, expiresIn: CHALLENGE_TTL_SECONDS });
    }

    if (body.action !== 'submit') return reply(res, 400, { error: 'Unknown leaderboard action.' });
    const signature = String(body.signature || '');
    const signedBytes = String(body.bytes || '');
    if (!signature || !signedBytes || signedBytes.length > 4096) {
      return reply(res, 400, { error: 'A wallet signature is required.' });
    }

    const [challenge] = await sql`
      SELECT message
      FROM lofi_leaderboard_challenges
      WHERE mode = ${mode} AND address = ${address} AND expires_at > NOW()
    `;
    if (!challenge) return reply(res, 401, { error: 'The score confirmation expired. Please try again.' });

    const signedMessage = Buffer.from(signedBytes, 'base64').toString('utf8');
    if (!signedMessage || signedMessage !== challenge.message) {
      return reply(res, 401, { error: 'The signature does not match this score.' });
    }

    const { SuiGrpcClient } = await import('@mysten/sui/grpc');
    const client = new SuiGrpcClient({ network: 'mainnet', baseUrl: 'https://fullnode.mainnet.sui.io:443' });
    const verified = await client.verifySignature({
      personalMessage: Buffer.from(signedBytes, 'base64'),
      signature,
      address,
    });
    if (!verified.valid) return reply(res, 401, { error: 'Wallet signature could not be verified.' });

    const consumed = await sql`
      DELETE FROM lofi_leaderboard_challenges
      WHERE mode = ${mode} AND address = ${address} AND message = ${challenge.message} AND expires_at > NOW()
      RETURNING address
    `;
    if (!consumed.length) return reply(res, 409, { error: 'This score confirmation was already used. Please try again.' });

    await sql`
      INSERT INTO lofi_leaderboard_scores (mode, address, score)
      VALUES (${mode}, ${address}, ${score})
      ON CONFLICT (mode, address) DO UPDATE
      SET score = EXCLUDED.score, updated_at = NOW()
      WHERE EXCLUDED.score > lofi_leaderboard_scores.score
    `;
    const [bestRow] = await sql`
      SELECT score::TEXT AS score
      FROM lofi_leaderboard_scores
      WHERE mode = ${mode} AND address = ${address}
    `;
    const entries = await topScores(sql, mode);
    return reply(res, 200, {
      ok: true,
      mode,
      address,
      best: Number(bestRow.score),
      entries: entries.map((entry, index) => ({ rank: index + 1, address: entry.address, score: Number(entry.score) })),
    });
  } catch (error) {
    const status = Number(error && error.status) || 500;
    if (status >= 500) console.error('[leaderboard] request failed', error);
    return reply(res, status, { error: status >= 500 ? 'Could not access the leaderboard database.' : error.message });
  }
};
