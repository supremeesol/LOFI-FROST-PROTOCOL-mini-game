(() => {
  const screen = document.getElementById('startScreen');
  if (!screen) return;
  const byId = id => document.getElementById(id);
  const menu = document.createElement('div');
  menu.className = 'frostMenu';
  const icon = path => '<svg viewBox="0 0 24 24" aria-hidden="true">' + path + '</svg>';
  const paths = {
    play: '<path d="M7 4l14 8-14 8z"/>',
    settings: '<path d="M4 20v-6m5 6V9m5 11V5m5 15V11"/>',
    customize: '<path d="M8 4l4 2 4-2 6 5-4 4-2-2v9H8v-9l-2 2-4-4z"/>',
    about: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',
    quit: '<path d="M10 5H5v14h5m5-12l5 5-5 5m-6-5h11"/>'
  };
  menu.innerHTML = `
    <button class="frostProfile" type="button" aria-label="About supremeesol">◈ &nbsp; supremeesol</button>
    <div class="frostTools"></div>
    <nav class="frostNav" aria-label="Main menu">
      <button type="button" data-action="modes">${icon(paths.play)} Start game</button>
      <button type="button" data-action="settings">${icon(paths.settings)} Settings</button>
      <button type="button" data-action="customize">${icon(paths.customize)} Customize</button>
      <button type="button" data-action="about">${icon(paths.about)} About</button>
      <button type="button" data-action="quit">${icon(paths.quit)} Quit</button>
    </nav>
    <div class="frostRight">
      <button class="frostMap" type="button">
        <span class="frostThumb" aria-hidden="true"></span>
        <span class="frostMapText"><small>New map</small><b>Frost Vault</b><span>Explore the frozen facility.</span></span>
        <span class="frostArrow" aria-hidden="true">›</span>
      </button>
    </div>
    <div class="frostStatus"><i></i><b>ONLINE</b><span>LOFI · FROST PROTOCOL</span></div>
    <div class="frostDialog" hidden>
      <section class="frostDialogCard" role="dialog" aria-modal="true" aria-labelledby="frostDialogTitle">
        <h2 id="frostDialogTitle"></h2><div class="frostDialogBody"></div>
        <button type="button" class="frostClose">Back to menu</button>
      </section>
    </div>`;
  screen.append(menu);
  const tools = menu.querySelector('.frostTools');
  tools.append(byId('sndBtn'), byId('startGear'));
  const full = document.createElement('button');
  full.type = 'button';
  full.setAttribute('aria-label', 'Toggle fullscreen');
  full.innerHTML = icon('<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>');
  tools.append(full);
  full.addEventListener('click', () => {
    if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
    else if (document.documentElement.webkitRequestFullscreen) document.documentElement.webkitRequestFullscreen();
  });
  const enter = byId('startBtn');
  enter.classList.add('frostEnter');
  const label = document.createElement('span');
  label.className = 'frostEnterText';
  label.textContent = 'Enter game »';
  enter.append(label);
  menu.querySelector('.frostRight').append(enter);
  menu.querySelector('.frostProfile').addEventListener('click', () => menu.querySelector('[data-action="about"]').click());
  const status = menu.querySelector('.frostStatus');
  function syncConnection() {
    status.querySelector('b').textContent = navigator.onLine ? 'ONLINE' : 'OFFLINE';
    status.querySelector('i').style.background = navigator.onLine ? '#43e777' : '#f3a55b';
  }
  syncConnection();
  addEventListener('online', syncConnection);
  addEventListener('offline', syncConnection);
  const scores = byId('leaderboardOpen');
  scores.style.cssText = 'position:static;height:auto;padding:3px 7px;font-size:12px;border:1px solid #36577e;color:#cde3ff;background:#0b2039';
  status.append(scores);
  const dialog = menu.querySelector('.frostDialog');
  const title = byId('frostDialogTitle');
  const body = menu.querySelector('.frostDialogBody');
  const close = menu.querySelector('.frostClose');
  const storage = document.createElement('div');
  storage.hidden = true;
  menu.append(storage);
  const modeGroup = byId('modes');
  const wallet = byId('wltBtn');
  storage.append(modeGroup, wallet);
  let previous;
  function show(name, content) {
    previous = document.activeElement;
    title.textContent = name;
    body.replaceChildren();
    if (typeof content === 'string') body.innerHTML = content;
    else body.append(content);
    dialog.hidden = false;
    close.focus();
  }
  function hide() {
    dialog.hidden = true;
    storage.append(modeGroup, wallet);
    if (previous && previous.isConnected) previous.focus();
  }
  close.addEventListener('click', hide);
  dialog.addEventListener('click', e => { if (e.target === dialog) hide(); });
  document.addEventListener('keydown', e => {
    if (!dialog.hidden && e.key === 'Escape') { e.stopPropagation(); hide(); }
  }, true);
  function modes(vault) {
    show('Choose your mission', modeGroup);
    const launch = document.createElement('button');
    launch.type = 'button';
    launch.className = 'frostChoice';
    launch.textContent = 'Enter game';
    launch.addEventListener('click', () => { hide(); enter.click(); });
    body.append(launch);
    if (vault) modeGroup.querySelector('[data-m="vault"]').click();
  }
  menu.querySelector('.frostMap').addEventListener('click', () => modes(true));
  menu.querySelector('.frostNav').addEventListener('click', e => {
    const action = e.target.closest('[data-action]')?.dataset.action;
    if (!action) return;
    if (action === 'modes') modes(false);
    if (action === 'settings') byId('startGear').click();
    if (action === 'customize') {
      show('Customize menu', '<p>Choose your menu accent.</p><button class="frostChoice" data-color="#19baff">Ice blue</button><button class="frostChoice" data-color="#61e2ff">Glacier</button><button class="frostChoice" data-color="#a6a0ff">Violet</button>');
      body.querySelectorAll('[data-color]').forEach(b => b.addEventListener('click', () => {
        menu.style.setProperty('--ice', b.dataset.color);
        try { localStorage.setItem('frost_menu_accent', b.dataset.color); } catch (_) {}
      }));
    }
    if (action === 'about') {
      show('About', '<p>LOFI: Frost Protocol is a browser game set in snowbound Sui City. Built for CLAY Hackathon III by supremeesol.</p><button type="button" class="frostChoice" data-help>How to play</button>');
      body.querySelector('[data-help]').addEventListener('click', () => { hide(); byId('helpBtn').click(); });
      body.append(wallet);
      wallet.style.cssText = 'position:static;max-width:100%;margin:12px 0';
    }
    if (action === 'quit') {
      show('Quit', '<p>You can close this browser tab when you are ready.</p>');
    }
  });
  try {
    const color = localStorage.getItem('frost_menu_accent');
    if (['#19baff','#61e2ff','#a6a0ff'].includes(color)) menu.style.setProperty('--ice', color);
  } catch (_) {}
})();
