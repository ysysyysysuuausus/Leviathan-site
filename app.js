(function () {
  'use strict';

  const DEFAULTS = {
    heroTitle: 'LEVIATHAN',
    heroText: 'Создавай будущее вместе с нами.',
    aboutTitle: 'Введение',
    aboutText: 'LEVIATHAN — фракция, созданная для тех, кто хочет быть частью чего-то большего.',
    roles: ['Leviathan', 'Глас Leviathan', 'Мастер', 'Хранитель', 'Сердце'],
    roleDescriptions: {
      'Leviathan': 'Глава фракции. Определяет общий курс, принимает ключевые решения и отвечает за развитие Leviathan.',
      'Глас Leviathan': 'Представляет фракцию, передаёт решения руководства и поддерживает связь с участниками.',
      'Мастер': 'Руководит строительным направлением и распределяет работу.',
      'Хранитель': 'Отвечает за склады, сортировку и учёт ресурсов, следит за порядком хранения и запасами.',
      'Сердце': 'Главный по механизмам. Проектирует и контролирует техническую инфраструктуру, механизмы, фермы и технические системы.'
    },
    departments: ['Ресурсы', 'Механизмы и фермы', 'Строительство'],
    departmentDescriptions: {},
    history: [],
    members: [],
    links: {
      discord: 'https://discord.gg/t3kE82qYa'
    }
  };

  const app = document.getElementById('app');
  const drawer = document.getElementById('drawer');
  const drawerShade = document.getElementById('drawerShade');
  const menuBtn = document.getElementById('menuBtn');
  let data = clone(DEFAULTS);

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char];
    });
  }

  function safeImagePath(value) {
    const raw = String(value || '').trim();
    if (!raw) return '';
    // Accept local root-level file names and HTTPS image URLs only.
    if (/^https:\/\//i.test(raw)) return raw;
    if (/^[a-zA-Z0-9._-]+\.(png|jpe?g|webp|gif)$/i.test(raw)) return raw;
    return '';
  }

  function routeName() {
    const raw = (window.location.hash || '#/home').replace(/^#\/?/, '').split(/[?&]/)[0];
    const known = ['home', 'map', 'about', 'kmd', 'departments', 'players', 'history', 'join'];
    return known.indexOf(raw) >= 0 ? raw : 'home';
  }

  function shell(section, kicker, title, lead, body, pixel) {
    return '<section class="page page-enter">' +
      '<div class="breadcrumb"><span>Главная</span><span>/</span><span>' + escapeHtml(section) + '</span><span>/</span><span>' + escapeHtml(title) + '</span></div>' +
      '<header class="page-head"><div class="eyebrow page-kicker">' + escapeHtml(kicker) + '</div>' +
      '<h1 class="page-title' + (pixel ? ' pixel-title' : '') + '">' + escapeHtml(title) + '</h1>' +
      (lead ? '<p class="page-lead">' + escapeHtml(lead) + '</p>' : '') + '</header>' + body + '</section>';
  }

  function infoCard(label, title, description, number) {
    return '<article class="info-card reveal"><div class="index">' + escapeHtml(label) + ' / ' + String(number + 1).padStart(2, '0') + '</div>' +
      '<h3><i class="role-mark"></i>' + escapeHtml(title) + '</h3><p>' + escapeHtml(description || 'Описание будет добавлено.') + '</p></article>';
  }

  function homePage() {
    const tiles = [
      ['▤', 'Введение', 'Кто мы, наши цели и принципы.', 'about'],
      ['⌘', 'КМД состав', 'Руководящие должности Leviathan.', 'kmd'],
      ['◈', 'Отделы', 'Основные направления работы.', 'departments'],
      ['♧', 'Участники', 'Игроки и участники фракции.', 'players'],
      ['◷', 'История', 'События и этапы развития.', 'history'],
      ['▦', 'Карта мира', 'Исследуй мир ShyMiners на интерактивной карте.', 'map'],
      ['↗', 'Набор', 'Присоединяйся к нашей команде.', 'join']
    ];
    return '<section class="hero">' +
      '<img class="hero-logo" src="logo.png" alt="Логотип Leviathan">' +
      '<div class="eyebrow">MINECRAFT FACTION • COMMUNITY</div>' +
      '<h1>' + escapeHtml(data.heroTitle || 'LEVIATHAN') + '</h1>' +
      '<p>' + escapeHtml(data.heroText || '') + '</p>' +
      '<div class="hero-actions"><a class="button" href="#/join">Вступить во фракцию</a><a class="button outline" href="#/about">О фракции</a></div>' +
      '<div class="server-status-widget" id="homeServerStatus"><div class="server-status-title"><i class="server-status-light is-loading"></i><span><strong>SHYMINERS</strong><small>eu.shyminers.fun</small></span></div><div class="server-status-values"><strong data-server-label>Проверяем…</strong><span data-server-count>— / — игроков</span></div></div>' +
      '<div class="hero-scroll">SCROLL TO EXPLORE ↓</div></section>' +
      '<section class="page home-sections"><div class="eyebrow">EXPLORE LEVIATHAN</div><h2 class="page-title pixel-title">РАЗДЕЛЫ САЙТА</h2>' +
      '<div class="quick-grid">' + tiles.map(function (tile, index) {
        return '<a class="quick-card reveal' + (tile[3] === 'map' ? ' quick-card-map' : '') + '" style="transition-delay:' + (index * 55) + 'ms" href="#/' + tile[3] + '"><div class="quick-icon">' + tile[0] + '</div>' +
          '<div class="card-kicker">SECTION / 0' + (index + 1) + '</div><h3>' + tile[1] + '</h3><p>' + tile[2] + '</p></a>';
      }).join('') + '</div></section>';
  }

  function aboutPage() {
    return shell('Вики', '01 / WIKI', data.aboutTitle || 'Введение', 'Википедия фракции LEVIATHAN. Основная информация и ответы на вопросы.',
      '<div class="intro-panel reveal"><p>' + escapeHtml(data.aboutText) + '</p></div>' +
      '<div class="content-divider"></div><h2 class="section-title">Впервые во фракции?</h2>' +
      '<ul class="link-list"><li><a href="#/join">Как присоединиться к Leviathan</a></li><li><a href="#/departments">Познакомиться с отделами</a></li><li><a href="#/players">Посмотреть участников</a></li></ul>', false);
  }

  function kmdPage() {
    const roles = Array.isArray(data.roles) ? data.roles : [];
    const cards = roles.map(function (role, index) {
      const description = data.roleDescriptions && data.roleDescriptions[role] ? data.roleDescriptions[role] : 'Описание этой должности можно добавить в content.json.';
      return infoCard('COMMAND', role, description, index);
    }).join('');
    return shell('Вики', '02 / STRUCTURE', 'КМД состав', 'Руководящие должности и структура фракции.', '<div class="card-grid">' + cards + '</div>', true);
  }

  function departmentsPage() {
    const departments = Array.isArray(data.departments) ? data.departments : [];
    const cards = departments.map(function (name, index) {
      const description = data.departmentDescriptions && data.departmentDescriptions[name] ? data.departmentDescriptions[name] : 'Описание задач отдела можно добавить в content.json.';
      return infoCard('DEPARTMENT', name, description, index);
    }).join('');
    return shell('Вики', '03 / DIVISIONS', 'Отделы', 'Направления, в которых развивается LEVIATHAN.', '<div class="card-grid">' + cards + '</div>', false);
  }

  function playersPage() {
    const members = Array.isArray(data.members) ? data.members : [];
    const playerRows = members.map(function (member, index) {
      const nickname = String(member.nickname || 'Игрок');
      const role = String(member.role || 'Участник');
      const description = String(member.description || '');
      const image = safeImagePath(member.skin);
      const initial = escapeHtml(nickname.slice(0, 1).toUpperCase());
      const imageMarkup = image
        ? '<img src="' + escapeHtml(image) + '" alt="Голова ' + escapeHtml(nickname) + '" loading="lazy" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'grid\'">'
        : '';
      return '<article class="member-card reveal" data-member-name="' + escapeHtml(nickname.toLowerCase()) + '" data-member-role="' + escapeHtml(role.toLowerCase()) + '" style="transition-delay:' + Math.min(index * 35, 350) + 'ms">' +
        '<div class="member-row"><div class="skin-wrap">' + imageMarkup + '<span class="skin-fallback"' + (image ? '' : ' style="display:grid"') + '>' + initial + '</span></div>' +
        '<div class="member-info"><h3>' + escapeHtml(nickname) + '</h3><div class="member-meta"><span>' + escapeHtml(role) + '</span>' + (description ? '<small>' + escapeHtml(description) + '</small>' : '') + '</div></div>' +
        '<div class="member-number">' + String(index + 1).padStart(2, '0') + '</div></div></article>';
    }).join('');

    const listBody = members.length
      ? '<div class="member-toolbar"><h2>Игроки</h2><span class="member-count">' + members.length + ' участников</span></div>' +
        '<input class="member-search" id="memberSearch" type="search" placeholder="Поиск игрока…" aria-label="Поиск игрока">' +
        '<div class="member-grid" id="memberGrid">' + playerRows + '</div><div class="empty-state" id="noPlayersFound" hidden>По этому запросу никого не найдено.</div>'
      : '<div class="empty-state"><strong>Список участников пока пуст</strong>Добавь игроков в массив <code>members</code> файла <code>content.json</code>. Инструкция находится в README.</div>';

    return shell('Сообщество', '04 / COMMUNITY', 'Участники', 'Игроки, которые создают историю LEVIATHAN.', listBody, false);
  }

  function historyPage() {
    const events = Array.isArray(data.history) ? data.history : [];
    const content = events.length
      ? '<div class="timeline">' + events.map(function (event) {
          return '<article class="event-card reveal"><div class="event-year">' + escapeHtml(event.year || '') + '</div><div><h3>' + escapeHtml(event.title || 'Событие') + '</h3><p>' + escapeHtml(event.description || '') + '</p></div></article>';
        }).join('') + '</div>'
      : '<div class="empty-state">История пока не добавлена.</div>';
    return shell('История', '05 / CHRONICLE', 'История', 'Хронология важных событий и этапов фракции.', content, false);
  }

  function mapPage() {
    const mapUrl = 'https://map.shyminers.fun/';
    return shell('Мир сервера', '07 / WORLD MAP', 'Карта мира', 'Исследуй мир ShyMiners прямо на сайте LEVIATHAN.',
      '<div class="map-toolbar reveal">' +
        '<div class="map-toolbar-copy"><i class="map-live-dot"></i><span><strong>SHYMINERS • 7 СЕЗОН</strong><small>Интерактивная карта сервера</small></span></div>' +
        '<div class="map-toolbar-actions"><button class="button" id="mapFullscreenBtn" type="button">Во весь экран</button>' +
          '<a class="button outline" href="' + mapUrl + '" target="_blank" rel="noopener noreferrer">Открыть отдельно ↗</a></div>' +
      '</div>' +
      '<div class="map-frame-wrap reveal"><iframe id="serverMapFrame" src="' + mapUrl + '" title="Интерактивная карта мира ShyMiners" loading="lazy" allow="fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' +
      '<div class="map-note"><span>⌁</span><p>Перемещай карту и меняй масштаб жестами или колёсиком мыши. Если карта не загрузится внутри сайта, открой её отдельно.</p>' +
        '<a href="' + mapUrl + '" target="_blank" rel="noopener noreferrer">Открыть оригинальную карту</a></div>', false);
  }

  function joinPage() {
    const discord = escapeHtml((data.links && data.links.discord) || DEFAULTS.links.discord);
    
    return shell('Сообщество', '06 / RECRUITMENT', 'Набор во фракцию', 'Стань частью команды и помогай создавать историю LEVIATHAN.',
      '<div class="join-panel reveal"><h2>МЫ ЖДЁМ ИМЕННО ТЕБЯ!</h2><p>Хочешь играть в команде, развивать проекты, строить и участвовать в жизни фракции? Напиши нам в Discord и расскажи немного о себе.</p>' +
      '<div class="hero-actions"><a class="button" href="' + discord + '" target="_blank" rel="noopener noreferrer">Подать заявку в Discord</a></div>' +
      '<div class="pill-row"><span class="pill">Командная игра</span><span class="pill">Развитие</span><span class="pill">Строительство</span></div></div>', false);
  }

  const ROUTES = {
    home: homePage,
    map: mapPage,
    about: aboutPage,
    kmd: kmdPage,
    departments: departmentsPage,
    players: playersPage,
    history: historyPage,
    join: joinPage
  };

  function observeReveals() {
    const items = document.querySelectorAll('#app .reveal:not(.visible)');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (element) { element.classList.add('visible'); });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    items.forEach(function (element) { observer.observe(element); });
  }

  function updateNavigation(route) {
    document.querySelectorAll('[data-route]').forEach(function (link) {
      const active = link.getAttribute('data-route') === route;
      link.classList.toggle('current', active);
      if (active && link.closest('.nav-submenu')) {
        const submenu = link.closest('.nav-submenu');
        submenu.classList.add('is-open');
        const group = submenu.getAttribute('data-submenu');
        const toggle = document.querySelector('[data-group="' + group + '"]');
        if (toggle) {
          toggle.classList.add('is-open');
          toggle.setAttribute('aria-expanded', 'true');
        }
      }
    });
  }

  function render() {
    const route = routeName();
    const page = ROUTES[route] || ROUTES.home;
    app.innerHTML = page();
    document.title = ({
      home: 'LEVIATHAN — Главная', map: 'Карта мира — LEVIATHAN', about: 'Введение — LEVIATHAN', kmd: 'КМД состав — LEVIATHAN',
      departments: 'Отделы — LEVIATHAN', players: 'Участники — LEVIATHAN', history: 'История — LEVIATHAN', join: 'Набор — LEVIATHAN'
    })[route];
    updateNavigation(route);
    observeReveals();
    attachMemberSearch();
    attachMapControls();
    updateServerStatusUI();
  }

  function attachMapControls() {
    const button = document.getElementById('mapFullscreenBtn');
    const frame = document.getElementById('serverMapFrame');
    if (!button || !frame) return;
    button.addEventListener('click', function () {
      if (frame.requestFullscreen) {
        const result = frame.requestFullscreen();
        if (result && typeof result.catch === 'function') {
          result.catch(function () { window.open('https://map.shyminers.fun/', '_blank', 'noopener'); });
        }
      } else {
        window.open('https://map.shyminers.fun/', '_blank', 'noopener');
      }
    });
  }

  function attachMemberSearch() {
    const input = document.getElementById('memberSearch');
    if (!input) return;
    input.addEventListener('input', function () {
      const query = input.value.trim().toLowerCase();
      let shown = 0;
      document.querySelectorAll('#memberGrid .member-card').forEach(function (card) {
        const matches = card.getAttribute('data-member-name').includes(query) || card.getAttribute('data-member-role').includes(query);
        card.hidden = !matches;
        if (matches) shown += 1;
      });
      const empty = document.getElementById('noPlayersFound');
      if (empty) empty.hidden = shown !== 0;
    });
  }

  // Public Minecraft status data. The API may expose only a sample of player names.
  const SERVER_ADDRESS = 'eu.shyminers.fun';
  const SERVER_STATUS_URL = 'https://whiscey.net/api/status/' + encodeURIComponent(SERVER_ADDRESS);
  let serverStatus = {
    loaded: false,
    error: false,
    online: null,
    playerCount: null,
    playerMax: null
  };







  function updateServerStatusUI() {
    const homeWidget = document.getElementById('homeServerStatus');
    if (!homeWidget) return;
    const light = homeWidget.querySelector('.server-status-light');
    const label = homeWidget.querySelector('[data-server-label]');
    const count = homeWidget.querySelector('[data-server-count]');
    let state = 'unknown';
    let statusText = 'Нет данных';
    if (!serverStatus.loaded) {
      state = 'loading';
      statusText = 'Проверяем…';
    } else if (!serverStatus.error && serverStatus.online === true) {
      state = 'online';
      statusText = 'Онлайн';
    } else if (!serverStatus.error && serverStatus.online === false) {
      state = 'offline';
      statusText = 'Оффлайн';
    }
    if (light) light.className = 'server-status-light is-' + state;
    if (label) label.textContent = statusText;
    if (count) {
      count.textContent = serverStatus.playerCount !== null && serverStatus.playerMax !== null
        ? serverStatus.playerCount + ' / ' + serverStatus.playerMax + ' игроков'
        : (serverStatus.playerCount !== null ? serverStatus.playerCount + ' игроков онлайн' : 'Количество игроков недоступно');
    }
  }


  async function fetchServerStatus() {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(function () { controller.abort(); }, 9000);
    try {
      const response = await fetch(SERVER_STATUS_URL, {
        method: 'GET',
        cache: 'no-store',
        signal: controller.signal
      });
      if (!response.ok) throw new Error('Status API returned ' + response.status);
      const payload = await response.json();
      const players = payload && payload.players ? payload.players : {};
      const countValue = Number(players.online);
      const maxValue = Number(players.max);
      serverStatus = {
        loaded: true,
        error: typeof payload.online !== 'boolean',
        online: typeof payload.online === 'boolean' ? payload.online : null,
        playerCount: Number.isFinite(countValue) ? countValue : null,
        playerMax: Number.isFinite(maxValue) ? maxValue : null
      };
    } catch (error) {
      serverStatus = { loaded: true, error: true, online: null, playerCount: null, playerMax: null };
      console.warn('Не удалось проверить статус ShyMiners:', error);
    } finally {
      window.clearTimeout(timeoutId);
      updateServerStatusUI();
    }
  }


  function startServerStatusPolling() {
    fetchServerStatus();
    window.setInterval(fetchServerStatus, 60000);
  }

  function openDrawer() {
    drawer.classList.add('open');
    drawerShade.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('drawer-open');
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    drawerShade.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('drawer-open');
  }

  menuBtn.addEventListener('click', function () {
    if (drawer.classList.contains('open')) closeDrawer(); else openDrawer();
  });
  document.getElementById('drawerClose').addEventListener('click', closeDrawer);
  drawerShade.addEventListener('click', closeDrawer);

  document.querySelectorAll('[data-group]').forEach(function (button) {
    button.addEventListener('click', function () {
      const name = button.getAttribute('data-group');
      const submenu = document.querySelector('[data-submenu="' + name + '"]');
      const willOpen = !submenu.classList.contains('is-open');
      submenu.classList.toggle('is-open', willOpen);
      button.classList.toggle('is-open', willOpen);
      button.setAttribute('aria-expanded', String(willOpen));
    });
  });

  drawer.querySelectorAll('a[href^="#/"]').forEach(function (link) {
    link.addEventListener('click', closeDrawer);
  });
  window.addEventListener('hashchange', function () {
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeDrawer();
  });

  async function loadContent() {
    try {
      const response = await fetch('content.json?v=5.3.0', { cache: 'no-store' });
      if (response.ok) {
        const incoming = await response.json();
        data = Object.assign(clone(DEFAULTS), incoming);
        data.links = Object.assign({}, DEFAULTS.links, incoming.links || {});
        if (!Array.isArray(data.members)) data.members = [];
        if (!Array.isArray(data.roles)) data.roles = clone(DEFAULTS.roles);
        if (!Array.isArray(data.departments)) data.departments = clone(DEFAULTS.departments);
        if (!Array.isArray(data.history)) data.history = [];
      }
    } catch (error) {
      console.warn('Не удалось загрузить content.json. Используются встроенные данные.', error);
    }
    render();
  }

  // Render immediately so the site never stays blank if the JSON request is delayed.
  render();
  loadContent();
  startServerStatusPolling();
}());
