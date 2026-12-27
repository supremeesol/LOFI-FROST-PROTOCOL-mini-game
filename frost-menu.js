(() => {
  const screen = document.getElementById('startScreen');
  if (!screen) return;
  const byId = id => document.getElementById(id);
  const svg = path => '<svg viewBox="0 0 24 24" aria-hidden="true">' + path + '</svg>';
  const menu = document.createElement('main');
  menu.className = 'frostMenu';
  menu.innerHTML = `
    <div class="frostTools"></div>
    <nav class="frostNav" aria-label="Main menu">
      <button type="button" data-action="settings">${svg('<path d="M4 20v-6m5 6V9m5 11V5m5 15V11"/>')} Settings</button>
      <button type="button" data-action="about">${svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>')} About</button>
    </nav>
    <div class="frostRight">
      <button class="frostMap" type="button">
        <span class="frostThumb" aria-hidden="true"></span>
        <span class="frostMapText"><small>Choose mode</small><b></b><span></span></span>
        <span class="frostArrow" aria-hidden="true">›</span>
      </button>
    </div>
    <div class="frostDialog" hidden>
      <section class="frostDialogCard" role="dialog" aria-modal="true" aria-labelledby="frostDialogTitle">
        <h2 id="frostDialogTitle"></h2><div class="frostDialogBody"></div>
        <button type="button" class="frostClose">Done</button>
      </section>
    </div>`;
  screen.append(menu);
  const tools = menu.querySelector('.frostTools');
  tools.append(byId('sndBtn'));
  const full = document.createElement('button');
  full.type = 'button';
  full.setAttribute('aria-label', 'Toggle fullscreen');
  full.innerHTML = svg('<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>');
  if (document.fullscreenEnabled || document.webkitFullscreenEnabled) tools.append(full);
  full.addEventListener('click', () => {
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    else document.documentElement.webkitRequestFullscreen?.();
  });
  const enter = byId('startBtn');
  enter.classList.add('frostEnter');
  const label = document.createElement('span');
  label.className = 'frostEnterText';
  label.textContent = 'Play »';
  enter.append(label);
  menu.querySelector('.frostRight').append(enter);
  const storage = document.createElement('div');
  storage.hidden = true;
  menu.append(storage);
  const group = byId('modes');
  storage.append(group);
  menu.querySelector('.frostNav').prepend(byId('wltBtn'), byId('leaderboardOpen'));
  const dialog = menu.querySelector('.frostDialog');
  const body = menu.querySelector('.frostDialogBody');
  const close = menu.querySelector('.frostClose');
  const map = menu.querySelector('.frostMap');
  const maps = {
    waves: ['Sui City', 'Bear Waves'],
    vault: ['Frozen Vault', 'Find the keys'],
    cave: ['Secret Cave', 'Retrieve the relic'],
    bombs: ['Sui City · Timed', 'Defuse Bear Bombs']
  };
  function syncMap(mode) {
    const info = maps[mode] || maps.waves;
    map.querySelector('b').textContent = info[0];
    map.querySelector('.frostMapText span').textContent = info[1];
  }
  let selected = 'waves';
  try { selected = localStorage.getItem('lofi_frost_mode') || 'waves'; } catch (_) {}
  syncMap(selected);
  let previous;
  function show(title, content) {
    previous = document.activeElement;
    byId('frostDialogTitle').textContent = title;
    body.replaceChildren();
    if (typeof content === 'string') body.innerHTML = content;
    else body.append(content);
    dialog.hidden = false;
    close.focus();
  }
  function hide() {
    dialog.hidden = true;
    storage.append(group);
    if (previous?.isConnected) previous.focus();
  }
  close.addEventListener('click', hide);
  dialog.addEventListener('click', e => { if (e.target === dialog) hide(); });
  document.addEventListener('keydown', e => {
    if (!dialog.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); hide(); }
      if (e.key === 'Escape' || e.key === 'Enter') e.stopPropagation();
    }
  }, true);
  map.addEventListener('click', () => {
    close.textContent = 'Back to menu';
    show('Choose mode', group);
  });
  group.addEventListener('click', e => {
    const option = e.target.closest('[data-m]');
    if (!option) return;
    selected = option.dataset.m;
    syncMap(selected);
    hide();
  }, true);
  menu.querySelector('[data-action="settings"]').addEventListener('click', () => byId('startGear').click());
  menu.querySelector('[data-action="about"]').addEventListener('click', () => {
    close.textContent = 'Back to menu';
    show('About Frost Protocol', `
      <div class="frostAbout">
        <p>Welcome to Sui City, a frozen metropolis where the market crash has left the streets overrun by bears. As Lofi, explore the snowbound city and take on missions across its icy facilities.</p>
        <h3>The missions</h3>
        <p><b>Bear Waves</b> puts your endurance to the test across five waves, with boss encounters along the way.</p>
        <p><b>Frozen Vault</b> sends you into the city to find three hidden keys and reach the vault. <b>Secret Cave</b> takes you through a guarded cave in search of a relic.</p>
        <p><b>Defuse Bear Bombs</b> is a timed mission with five objectives to complete before the clock runs out.</p>
        <h3>Playing the game</h3>
        <p>Play with a keyboard and mouse, touch controls, or a supported gamepad. Settings lets you adjust audio, look sensitivity, and graphics quality. Touch gameplay works best in landscape.</p>
        <h3>Credits</h3>
        <p>Created by <b>supremeesol</b> for CLAY Hackathon III on Sui.</p>
      </div>`);
  });
})();
