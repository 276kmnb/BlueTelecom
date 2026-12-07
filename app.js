document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Hamburger Menu
  const menuBtn = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  if (menuBtn && mainNav) {
    menuBtn.addEventListener('click', () => {
      mainNav.classList.toggle('open');
      const expanded = mainNav.classList.contains('open');
      menuBtn.setAttribute('aria-expanded', expanded);
      menuBtn.textContent = expanded ? '✕' : '☰';
    });
  }

  // 2. Dark Mode Toggle with localStorage
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('bt-theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeBtn) themeBtn.textContent = '☀️';
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('bt-theme', 'light');
        themeBtn.textContent = '🌙';
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('bt-theme', 'dark');
        themeBtn.textContent = '☀️';
      }
    });
  }

  // 3. FAQ Accordion
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.parentElement.classList.toggle('active');
    });
  });

  // 4. Speedtest Simulator
  const startSpeedBtn = document.getElementById('start-speedtest');
  if (startSpeedBtn) {
    startSpeedBtn.addEventListener('click', () => {
      const resEl = document.getElementById('speedtest-result');
      startSpeedBtn.disabled = true;
      startSpeedBtn.textContent = 'Se testează conexiunea...';
      resEl.innerHTML = '<p>Măsurare ping și viteză 5G / Fibră...</p>';
      setTimeout(() => {
        const down = Math.floor(Math.random() * (940 - 650 + 1)) + 650;
        const up = Math.floor(Math.random() * (480 - 310 + 1)) + 310;
        const ping = Math.floor(Math.random() * (14 - 4 + 1)) + 4;
        resEl.innerHTML = `
          <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap:1rem; margin-top:1rem; text-align:center;">
            <div class="card" style="padding:1rem;"><strong>Download</strong><div style="font-size:1.5rem; color:#0284c7;">${down} Mbps</div></div>
            <div class="card" style="padding:1rem;"><strong>Upload</strong><div style="font-size:1.5rem; color:#0284c7;">${up} Mbps</div></div>
            <div class="card" style="padding:1rem;"><strong>Ping</strong><div style="font-size:1.5rem; color:#10b981;">${ping} ms</div></div>
          </div>`;
        startSpeedBtn.disabled = false;
        startSpeedBtn.textContent = 'Repornește Testul';
      }, 1400);
    });
  }
});


// =========================================================
// EFECT DE IARNĂ (NINSOARE UȘOARĂ) & CONTROL UTILIZATOR
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  let snowEnabled = localStorage.getItem('bt-snow') !== 'off';
  const snowBtn = document.createElement('button');
  snowBtn.className = 'snow-toggle-btn';
  snowBtn.title = 'Pornește / Oprește ninsoarea de iarnă';
  snowBtn.setAttribute('aria-label', 'Efect ninsoare iarnă');
  snowBtn.textContent = snowEnabled ? '❄️' : '🌨️';
  document.body.appendChild(snowBtn);

  snowBtn.addEventListener('click', () => {
    snowEnabled = !snowEnabled;
    localStorage.setItem('bt-snow', snowEnabled ? 'on' : 'off');
    snowBtn.textContent = snowEnabled ? '❄️' : '🌨️';
  });

  function createSnowflake() {
    if (!snowEnabled || document.hidden) return;
    const flake = document.createElement('div');
    flake.className = 'snowflake';
    flake.textContent = Math.random() > 0.5 ? '❄' : '•';
    flake.style.left = Math.random() * 100 + 'vw';
    flake.style.fontSize = (Math.random() * 10 + 10) + 'px';
    const duration = Math.random() * 4 + 4;
    flake.style.animationDuration = duration + 's';
    document.body.appendChild(flake);
    setTimeout(() => flake.remove(), duration * 1000);
  }

  setInterval(createSnowflake, 650);
});


// =========================================================
// FUNCȚIONALITĂȚI AVANSATE: BLUEBOT, SENIOR MODE, COMPARATOR,
// STATUS COMANDĂ, BUY-BACK, CALENDAR ADVENT & LIMBI
// =========================================================
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mod Conectivitate Seniori
  const seniorBtn = document.getElementById('senior-toggle');
  if (localStorage.getItem('bt-senior') === 'on') {
    document.documentElement.classList.add('senior-mode');
  }
  if (seniorBtn) {
    seniorBtn.addEventListener('click', () => {
      document.documentElement.classList.toggle('senior-mode');
      const active = document.documentElement.classList.contains('senior-mode');
      localStorage.setItem('bt-senior', active ? 'on' : 'off');
      seniorBtn.textContent = active ? '👓 Mod Normal' : '👓 Mod Seniori';
    });
  }

  // 2. Comutator Limbi (RO / RU / EN)
  const langSelect = document.getElementById('lang-select');
  const dict = {
    ro: { heroBtn: 'Comandă în rate 0%', promo: 'Cadouri de Sărbători: Telefoane 5G în rate 0% + Internet Fibră gratuit primele 3 luni!' },
    ru: { heroBtn: 'Заказать в рассрочку 0%', promo: 'Зимние подарки: Смартфоны 5G в рассрочку 0% + Оптоволоконный интернет бесплатно 3 месяца!' },
    en: { heroBtn: 'Order 0% Installments', promo: 'Winter Holiday Gifts: 5G Phones at 0% APR + Free Fiber Internet for the first 3 months!' }
  };
  if (langSelect) {
    const savedLang = localStorage.getItem('bt-lang') || 'ro';
    langSelect.value = savedLang;
    const applyLang = (l) => {
      const promoSpan = document.querySelector('.winter-promo-bar span:nth-child(2)');
      if (promoSpan && dict[l]) promoSpan.textContent = dict[l].promo;
      const heroBtn = document.querySelector('.hero-actions .btn-orange');
      if (heroBtn && dict[l]) heroBtn.textContent = dict[l].heroBtn;
    };
    applyLang(savedLang);
    langSelect.addEventListener('change', (e) => {
      localStorage.setItem('bt-lang', e.target.value);
      applyLang(e.target.value);
    });
  }

  // 3. Comparator Abonamente
  const calcPlanBtn = document.getElementById('calc-plan-btn');
  if (calcPlanBtn) {
    calcPlanBtn.addEventListener('click', () => {
      const net = document.getElementById('comp-net').value;
      const fiber = document.getElementById('comp-fiber').checked;
      let plan = 'Blue Start — 99 MDL/lună (15 GB + 300 min)';
      if (fiber) plan = 'Blue Family + Fibră 1000 Mbps — 249 MDL/lună (Nelimitat 5G + Internet Acasă)';
      else if (net === 'unl') plan = 'Blue Unlimited 5G+ — 149 MDL/lună (Internet Nelimitat + Apeluri Nelimitate)';
      else if (net === 'mid') plan = 'Blue Smart 50 — 125 MDL/lună (50 GB 5G + Apeluri Nelimitate)';
      document.getElementById('comp-result').innerHTML = `
        <div class="card card-dark" style="padding:1.25rem; text-align:center;">
          <div class="card-tag">RECOMANDAREA NOASTRĂ</div>
          <h3>${plan}</h3>
          <a href="comanda-abonament.html" class="btn btn-orange" style="margin-top:0.75rem;">Activează acest pachet</a>
        </div>`;
    });
  }

  // 4. Status Comandă / Portare
  const trackBtn = document.getElementById('track-btn');
  if (trackBtn) {
    trackBtn.addEventListener('click', () => {
      const code = document.getElementById('track-code').value.trim() || 'BT-2026';
      document.getElementById('track-result').innerHTML = `
        <div class="card" style="padding:1.25rem;">
          <div class="card-tag">COD: ${code.toUpperCase()}</div>
          <h3>Status: În curs de livrare prin curier 🚚</h3>
          <ul style="margin-top:0.75rem;">
            <li>✅ Comanda înregistrată și confirmată</li>
            <li>✅ Cartela eSIM / Dispozitivul pregătit în depozit</li>
            <li>🔄 Curierul Blue Express este pe traseu (Livrare azi până la 18:00)</li>
          </ul>
        </div>`;
    });
  }

  // 5. Calculator Buy-Back
  const bbBtn = document.getElementById('bb-calc-btn');
  if (bbBtn) {
    bbBtn.addEventListener('click', () => {
      const base = Number(document.getElementById('bb-model').value);
      const mult = Number(document.getElementById('bb-cond').value);
      const total = Math.round(base * mult) + 1500;
      document.getElementById('bb-result').innerHTML = `
        <div class="card card-dark" style="padding:1.25rem;">
          <div class="card-tag">EVALUARE INSTANTĂ + BONUS IARNĂ 1.500 MDL</div>
          <div class="price" style="font-size:1.8rem;">Reducere totală: ${total} MDL</div>
          <a href="telefoane.html" class="btn btn-orange">Alege noul telefon 5G</a>
        </div>`;
    });
  }

  // 6. Calendar Advent de Iarnă
  const adventGrid = document.getElementById('advent-grid');
  if (adventGrid) {
    const prizes = [
      '🎁 20 GB Internet 5G Gratuit pentru 30 zile!',
      '❄️ Voucher 500 MDL reducere la orice telefon Samsung sau iPhone!',
      '⚡ 50 MDL credit bonus la următoarea reîncărcare Prepay!',
      '📺 3 luni gratuite la pachetul TV Cinema & Sport HD!',
      '🚀 Activare gratuită eSIM + Roaming Winter Pass 3 zile!',
      '🎄 100 GB Internet 5G cadou de Sărbători!'
    ];
    prizes.forEach((prize, i) => {
      const card = document.createElement('article');
      card.className = 'card';
      card.style.textAlign = 'center';
      card.innerHTML = `
        <div class="card-icon">🎁</div>
        <h3>Cutia de Iarnă #${i + 1}</h3>
        <p>Apasă pentru a deschide cadoul tău zilnic.</p>
        <button type="button" class="btn btn-orange btn-full">Deschide Cadoul</button>
      `;
      card.querySelector('button').addEventListener('click', () => {
        document.getElementById('advent-reward').innerHTML = `
          <div class="card card-dark" style="text-align:center; padding:1.5rem;">
            <div class="card-tag">FELICITĂRI! AI CÂȘTIGAT:</div>
            <h2>${prize}</h2>
            <p>Cod promoțional: <strong>WINTER2026-${i + 1}</strong></p>
          </div>`;
      });
      adventGrid.appendChild(card);
    });
  }

  // 7. Chatbot BlueBot
  const launcher = document.createElement('button');
  launcher.className = 'bluebot-launcher';
  launcher.innerHTML = '🎅 BlueBot Asistent';
  document.body.appendChild(launcher);

  const win = document.createElement('div');
  win.className = 'bluebot-window';
  win.innerHTML = `
    <div class="bluebot-header">
      <span>🎅 BlueBot • Suport Iarnă 24/7</span>
      <button type="button" id="close-bot" style="background:none;border:none;font-weight:900;cursor:pointer;min-height:auto;">✕</button>
    </div>
    <div class="bluebot-messages" id="bot-msgs">
      <div class="bot-msg">Salut! Sunt BlueBot ❄️ Cu ce te pot ajuta astăzi?</div>
    </div>
    <div class="bluebot-quick">
      <button type="button" data-q="Cum plătesc factura?">💳 Factură</button>
      <button type="button" data-q="Oferte de iarnă 5G">🎁 Oferte Iarnă</button>
      <button type="button" data-q="Tarife Roaming">✈️ Roaming</button>
    </div>
    <div class="bluebot-input">
      <input type="text" id="bot-input" placeholder="Scrie o întrebare...">
      <button type="button" id="bot-send">Trimite</button>
    </div>
  `;
  document.body.appendChild(win);

  launcher.addEventListener('click', () => win.classList.toggle('open'));
  win.querySelector('#close-bot').addEventListener('click', () => win.classList.remove('open'));

  const replyBot = (q) => {
    const msgs = win.querySelector('#bot-msgs');
    msgs.innerHTML += `<div class="user-msg">${q}</div>`;
    let ans = 'Poți verifica toate detaliile în contul MyBlue sau apelând gratuit 060 00 00 00.';
    const low = q.toLowerCase();
    if (low.includes('factur')) ans = 'Poți achita factura instant online din secțiunea Plată Factură introducând numărul contractului.';
    else if (low.includes('iarn') || low.includes('ofert')) ans = 'De iarnă ai rate 0% la telefoane 5G, 3 luni gratuite la Fibră și cadouri zilnice în Calendarul Advent!';
    else if (low.includes('roaming')) ans = 'Activează Roaming Winter Pass cu 99 MDL pentru 10 GB în România și UE!';
    setTimeout(() => {
      msgs.innerHTML += `<div class="bot-msg">${ans}</div>`;
      msgs.scrollTop = msgs.scrollHeight;
    }, 300);
  };

  win.querySelectorAll('.bluebot-quick button').forEach(b => {
    b.addEventListener('click', () => replyBot(b.getAttribute('data-q')));
  });
  win.querySelector('#bot-send').addEventListener('click', () => {
    const inp = win.querySelector('#bot-input');
    if (inp.value.trim()) {
      replyBot(inp.value.trim());
      inp.value = '';
    }
  });
});
