import './style.css';

document.querySelector('#app').innerHTML = `
  <div class="app-shell">
    <header class="topbar">
      <div class="brand">
        <span class="brand-mark">Á</span>
        <div>
          <div class="brand-name">ÁRTE</div>
          <div class="brand-subtitle">AUTÓNAPLÓ</div>
        </div>
      </div>
      <button class="profile-button" aria-label="Profil">P</button>
    </header>

    <main>
      <section class="welcome">
        <p class="eyebrow">A TE DIGITÁLIS GARÁZSOD</p>
        <h1>Minden autónak<br>van egy története.</h1>
        <p class="intro">Kövesd nyomon járműved életútját egyetlen helyen.</p>
      </section>

      <section class="vehicle-card">
        <div class="vehicle-top">
          <span class="status-dot"></span>
          <span class="vehicle-status">DIGITÁLIS GARÁZS</span>
        </div>
        <div class="vehicle-placeholder">Á</div>
        <h2 id="vehicle-name">Még nincs hozzáadott autód</h2>
        <p id="vehicle-info">Hozd létre az első járműprofilodat!</p>
        <button class="primary-button" id="add-vehicle">
          + Jármű hozzáadása
        </button>
      </section>

      <section class="quick-section">
        <div class="section-heading">
          <div>
            <p class="eyebrow">ÁTLÁTHATÓ ELŐZMÉNYEK</p>
            <h2>Járműved adatai</h2>
          </div>
        </div>

        <div class="info-grid">
          <div class="info-card">
            <span class="info-icon">↗</span>
            <p>Futásteljesítmény</p>
            <strong>– km</strong>
          </div>
          <div class="info-card">
            <span class="info-icon">⚙</span>
            <p>Szervizelőzmények</p>
            <strong>0 bejegyzés</strong>
          </div>
          <div class="info-card">
            <span class="info-icon">▤</span>
            <p>Dokumentumok</p>
            <strong>0 fájl</strong>
          </div>
          <div class="info-card">
            <span class="info-icon">◷</span>
            <p>Alkatrészelőzmények</p>
            <strong>0 bejegyzés</strong>
          </div>
        </div>
      </section>

      <section class="bottom-note">
        <span>ÁRTE</span>
        <p>A vásárlástól, a mindennapi használaton át, egészen az eladásig.</p>
      </section>
    </main>

    <nav class="bottom-nav">
      <button class="nav-item active">⌂<span>Autóm</span></button>
      <button class="nav-item">⚙<span>Szerviz</span></button>
      <button class="nav-item">▤<span>Dokumentumok</span></button>
      <button class="nav-item">○<span>Profil</span></button>
    </nav>

    <div id="vehicle-modal" class="modal hidden">
      <form id="vehicle-form" class="modal-card">
        <button type="button" class="close-button" id="close-modal">×</button>
        <p class="eyebrow">ELSŐ LÉPÉS</p>
        <h2>Adjuk hozzá az autódat!</h2>
        <label>Márka
          <input name="make" required placeholder="Pl. Ford">
        </label>
        <label>Modell
          <input name="model" required placeholder="Pl. Mondeo">
        </label>
        <label>Gyártási év
          <input name="year" type="number" min="1900" max="2099" placeholder="Pl. 2008">
        </label>
        <label>Jelenlegi kilométeróra-állás
          <input name="odometer" type="number" min="0" placeholder="Pl. 245000">
        </label>
        <button class="primary-button" type="submit">Jármű mentése</button>
      </form>
    </div>
  </div>
`;

const modal = document.querySelector('#vehicle-modal');

document.querySelector('#add-vehicle').addEventListener('click', () => {
  modal.classList.remove('hidden');
});

document.querySelector('#close-modal').addEventListener('click', () => {
  modal.classList.add('hidden');
});

document.querySelector('#vehicle-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  const make = data.get('make');
  const model = data.get('model');
  const year = data.get('year');
  const odometer = data.get('odometer');

  document.querySelector('#vehicle-name').textContent = `${make} ${model}`;
  document.querySelector('#vehicle-info').textContent = `${
    year || 'Évjárat nincs megadva'
  } · ${
    odometer
      ? Number(odometer).toLocaleString('hu-HU') + ' km'
      : 'Kilométeróra nincs megadva'
  }`;

  document.querySelector('.vehicle-placeholder').textContent = `${make
    .charAt(0)
    .toUpperCase()}`;

  document.querySelector('.vehicle-placeholder').classList.add('has-car');
  document.querySelector('#add-vehicle').textContent = '✓ Jármű hozzáadva';
  document.querySelector('#add-vehicle').disabled = true;

  if (odometer) {
    document.querySelector('.info-card strong').textContent = `${Number(
      odometer
    ).toLocaleString('hu-HU')} km`;
  }

  modal.classList.add('hidden');
});
