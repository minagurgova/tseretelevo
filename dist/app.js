const $ = selector => document.querySelector(selector);
const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const chapterHref = id => '#glava-' + id;

const bookPhotoDimensions = {
  river: [1350, 1800],
  icons: [1350, 1800],
  window: [1800, 1350],
  kmetstvo: [1600, 1062],
  lane: [1200, 1800],
  plaque: [1800, 1200],
  founders: [1800, 1350],
  monument: [917, 939],
  'health-house': [1090, 759],
  adobe: [1800, 1350],
};

function photo(image, caption, className = '') {
  const size = className === 'chapter-photo' ? bookPhotoDimensions[image] : undefined;
  const dimensions = size ? ` width="${size[0]}" height="${size[1]}" style="--photo-ratio: ${size[0] / size[1]}"` : '';
  return `<figure class="${className}">
    <button class="photo-button" type="button" data-photo="${image}" data-caption="${caption}" aria-label="Увеличи снимката: ${caption}">
      <img src="assets/${image}.webp" alt="${caption}"${dimensions}>
    </button>
    ${image === 'health-house' ? `<figcaption>${caption}</figcaption>` : ''}
  </figure>`;
}

const themeTitles = new Map([
  ['kultura', 'Култура'],
  ['tradicii', 'Традиции'],
  ['priroda', 'Природа'],
  ['za-seloto', 'За селото'],
]);

function storyMarkup(part) {
  return `<section class="book-part" data-book-part="${bookPartHref(part)}">
    <header class="book-part-heading">
      <p class="eyebrow">${part.date}</p>
      <h2 class="book-part-title" id="${bookPartTitleId(part)}" tabindex="-1">${part.title}</h2>
    </header>
    <div class="prose">${part.passages.map(({id, title, paragraphs, photo: image, photoLead, quote, diagram}, index) => {
      const anchor = (suffix = '') => `id="${id}${suffix}" data-story-anchor tabindex="-1"`;
      const illustration = image ? photo(image[0], image[1], 'chapter-photo') : '';
      return `<section class="story-passage">
        ${title ? `<h3 ${anchor()}>${title}</h3>` : ''}
        ${photoLead ? `<div class="story-photo-context"><p>${photoLead}</p>${illustration}</div>` : ''}
        ${paragraphs.map((paragraph, i) => {
          const classes = [];
          if (!index && !i) classes.push('lead', 'story-opening');
          return `<p ${anchor(!title && !i ? '' : '-p' + (i + 1))}${classes.length ? ' class="' + classes.join(' ') + '"' : ''}>${paragraph}</p>`;
        }).join('')}
        ${quote ? `<blockquote class="story-quote"><p>„${quote[0]}“</p><footer>${quote[1]} · из книгата на Божил Тодоров</footer></blockquote>` : ''}
        ${photoLead ? '' : illustration}
        ${diagram === 'square' ? squarePlan() : ''}
      </section>`;
    }).join('')}</div>
  </section>`;
}

function hashContext(rawContext) {
  try {
    return rawContext ? decodeURIComponent(rawContext) : undefined;
  } catch {
    return undefined;
  }
}

function readPreference(storage, key) {
  try { return window[storage].getItem(key); }
  catch { return null; }
}

function writePreference(storage, key, value) {
  try { window[storage].setItem(key, value); }
  catch { /* The reader still works with storage disabled. */ }
}

function markDestination(heading) {
  if (!heading || prefersReducedMotion.matches) return;
  heading.animate(
    [{backgroundColor: '#b9974f45'}, {backgroundColor: 'transparent'}],
    {duration: 900, easing: 'ease-out'}
  );
}

function setupSectionSwipe(sectionLinks) {
  const mobile = matchMedia('(max-width: 759px)');
  let gesture;

  document.addEventListener('touchstart', event => {
    gesture = undefined;
    const target = event.target;
    if (!mobile.matches || event.touches.length !== 1 || !target.closest('.site-header, #main, body > footer')
        || target.closest('.book-corner, .book-jacket-button, dialog')) return;
    gesture = {start: event.touches[0], axis: null};
  }, {passive: true});

  document.addEventListener('touchmove', event => {
    if (!gesture || event.touches.length !== 1) return;
    const point = event.touches[0];
    if (point.identifier !== gesture.start.identifier) return;
    if (!gesture.axis) {
      const horizontal = Math.abs(point.clientX - gesture.start.clientX);
      const vertical = Math.abs(point.clientY - gesture.start.clientY);
      if (horizontal >= 12 && horizontal >= vertical * 1.25) gesture.axis = 'horizontal';
      else if (vertical >= 12 && vertical >= horizontal) gesture.axis = 'vertical';
    }
    if (gesture.axis === 'horizontal' && event.cancelable) event.preventDefault();
  }, {passive: false});

  document.addEventListener('touchcancel', () => { gesture = undefined; }, {passive: true});
  document.addEventListener('touchend', event => {
    const initial = gesture;
    gesture = undefined;
    const end = event.changedTouches[0];
    if (!initial || initial.axis === 'vertical' || !mobile.matches || event.touches.length
        || end?.identifier !== initial.start.identifier) return;
    if (initial.axis === 'horizontal' && event.cancelable) event.preventDefault();
    const horizontal = initial.start.clientX - end.clientX;
    const vertical = Math.abs(initial.start.clientY - end.clientY);
    if (Math.abs(horizontal) < 44 || Math.abs(horizontal) < vertical * 1.25) return;

    const current = sectionLinks.findIndex(link => link.getAttribute('aria-current') === 'location');
    if (current < 0) return;
    if (event.cancelable) event.preventDefault();
    sectionLinks[current + Math.sign(horizontal)]?.click();
  }, {passive: false});
}

function setupVillageTabs() {
  const groups = new Map();
  for (const section of document.querySelectorAll('.village-articles')) {
    const list = document.createElement('div');
    list.className = 'village-tabs';
    list.setAttribute('role', 'tablist');
    list.setAttribute('aria-label', themeTitles.get(section.id));

    const topics = [...section.querySelectorAll(':scope > article')].map(panel => {
      const heading = document.getElementById(panel.getAttribute('aria-labelledby'));
      const key = panel.dataset.topicKey ?? heading.id.slice(section.id.length + 1);
      const tab = document.createElement('a');
      const body = document.createElement('div');
      body.className = 'village-panel-body';
      body.append(...[...panel.children].slice(1));
      panel.append(body);
      tab.id = heading.id + '-tab';
      tab.href = `#${section.id}/${key}`;
      tab.textContent = panel.dataset.topicLabel ?? heading.textContent;
      tab.setAttribute('role', 'tab');
      panel.id ||= heading.id + '-panel';
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.tabIndex = 0;
      list.append(tab);
      return {key, tab, panel, heading};
    });

    list.addEventListener('keydown', event => {
      const current = topics.findIndex(({tab}) => tab === event.target);
      if (current < 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const destinations = {
        ArrowLeft: (current + topics.length - 1) % topics.length,
        ArrowRight: (current + 1) % topics.length,
        Home: 0,
        End: topics.length - 1,
        ' ': current
      };
      if (!Object.hasOwn(destinations, event.key)) return;
      event.preventDefault();
      topics[destinations[event.key]].tab.click();
    });
    section.firstElementChild.after(list);
    groups.set(section.id, topics);
  }
  return groups;
}

function selectVillageTab(topics, key) {
  const selection = topics.find(topic => topic.key === key) ?? topics[0];
  for (const topic of topics) {
    const active = topic === selection;
    topic.tab.tabIndex = active ? 0 : -1;
    topic.tab.setAttribute('aria-selected', String(active));
    topic.panel.hidden = !active;
    topic.panel.inert = !active;
  }
  return selection;
}

function setupNavigation() {
  const events = eventEntries();
  const eventsByKey = new Map(events.map(event => [event.key, event]));
  const sectionLinks = [...document.querySelectorAll('.section-nav a')];
  const villagePages = [...document.querySelectorAll('[data-village-page]')];
  const historyTitle = document.title;
  const bookSection = $('#nachalo');
  const routePositions = new Map();
  const villageTabs = setupVillageTabs();
  const lightbox = $('#lightbox');
  const natureHeadings = new Map([
    ['rasteniya', 'plant-title-river'], ['jivotni', 'habitat-title-river'], ['gori', 'plant-title-woods']
  ]);
  let activeHash = location.hash;
  let activePage;
  let restoreFrame = 0;
  let linkPress;
  let chapterBookmark = readPreference('localStorage', 'tseretelevo-reading-place');
  const bookmarkPath = chapterBookmark?.startsWith('#glavi/') && chapterBookmark.split('/');
  if (!bookmarkPath || !findStoryLocation(hashContext(bookmarkPath[1]), bookmarkPath[2])) chapterBookmark = null;
  const saveBookmark = target => {
    history.replaceState(history.state, '', target);
    activeHash = location.hash;
  };
  const rememberReading = target => {
    if (chapterBookmark === target) return;
    chapterBookmark = target;
    writePreference('localStorage', 'tseretelevo-reading-place', target);
    book.setBookmark(target);
  };
  const book = setupVillageBook(events, (target, keepFocus, lastLeaf) => {
    if (/^#glav(?:i|a-)/.test(location.hash)) saveBookmark(target);
    else history.pushState(null, '', target);
    sync(true, keepFocus, lastLeaf);
  }, saveBookmark, rememberReading);
  book.setBookmark(chapterBookmark);
  history.scrollRestoration = 'manual';

  function recordPosition(position = window.scrollY) {
    if (!activePage) return;
    routePositions.set(activeHash, position);
  }

  document.addEventListener('pointerdown', event => {
    const link = event.target.closest('a[href^="#"]');
    linkPress = link && event.button === 0 ? {link, y: window.scrollY} : undefined;
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    const internal = link?.getAttribute('href')?.startsWith('#') && !link.target && !link.hasAttribute('download')
      && !event.defaultPrevented && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
    if (!internal) return;

    if (link.matches('.skip')) {
      event.preventDefault();
      $('#main').focus();
      return;
    }
    event.preventDefault();
    const fromTab = link.getAttribute('role') === 'tab';
    const position = event.detail && linkPress?.link === link ? linkPress.y : window.scrollY;
    linkPress = undefined;
    if (fromTab && link.getAttribute('aria-selected') === 'true') return;
    recordPosition(position);
    if (link.hash !== location.hash) history.pushState(null, '', link.hash);
    sync(true, false, false, false, fromTab);
    if (fromTab) restorePosition(position);
  });

  function focusAt(target, moveFocus) {
    if (!target) return;
    if (moveFocus) target.focus({preventScroll: true});
    target.scrollIntoView({block: 'start'});
  }

  function restorePosition(position) {
    window.scrollTo(0, position);
    restoreFrame = requestAnimationFrame(() => {
      restoreFrame = 0;
      window.scrollTo(0, position);
    });
  }

  function showPage(page) {
    const wasHidden = bookSection.hidden;
    for (const section of villagePages) section.hidden = section.id !== page;
    bookSection.hidden = Boolean(page);
    activePage = page;
    if (wasHidden && !page) book.refresh();
    document.title = page ? themeTitles.get(page) + ' · Церетелево' : historyTitle;
    for (const link of sectionLinks) {
      if (link.hash === '#' + (page ?? 'nachalo')) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  const oldPeriods = {
    '#period-origins': 'zaselvane',
    '#period-1865-1869': '1865–1867',
    '#period-1876': '1876',
    '#period-1882-1900': '1882',
    '#period-growth': '1927',
    '#period-1941-1944': '1941–1944',
    '#period-1945-1986': '1945',
    '#period-memory': '1988'
  };

  function sync(moveFocus, keepBookFocus = false, lastLeaf = false, restoring = false, fromTab = false) {
    if (lightbox.open) lightbox.close();
    cancelAnimationFrame(restoreFrame);
    restoreFrame = 0;
    activeHash = location.hash;
    const previousPosition = restoring ? routePositions.get(activeHash) : undefined;
    const [requestedRoute, rawContext, sectionId] = location.hash.split('/');
    const oldSourcesRoute = requestedRoute === '#glavi' && rawContext === 'iztochnici';
    const referenceRoute = oldSourcesRoute
      ? (sectionId === 'snimki-i-licenzi' ? '#snimki-i-licenzi' : '#iztochnici')
      : requestedRoute;
    if (referenceRoute === '#iztochnici' || referenceRoute === '#snimki-i-licenzi') {
      if (oldSourcesRoute) saveBookmark(referenceRoute);
      if (!moveFocus) showPage('za-seloto');
      const heading = document.getElementById(referenceRoute.slice(1));
      heading.closest('details').open = true;
      focusAt(heading, moveFocus);
      return;
    }
    // The removed map routes still lead visitors to the village overview.
    const route = ['', '#dnes', '#karta', '#mesta', '#main'].includes(requestedRoute)
      ? '#za-seloto' : requestedRoute;
    const context = requestedRoute === '#dnes' ? 'dnes' : hashContext(rawContext);
    const legacyChapter = chapters.find(chapter => chapterHref(chapter.id) === route);
    const rawEventKey = context?.startsWith('vreme-') ? context.slice(6) : null;
    const eventKey = resolveEventKey(rawEventKey);
    const oldEvent = oldPeriods[route] ?? (route === '#vreme' || route === '#reading' ? context : undefined);
    const event = legacyChapter
      ? events.find(item => item.chapter === legacyChapter.id && item.key === eventKey)
        ?? events.find(item => item.chapter === legacyChapter.id)
      : route === '#glavi' || oldEvent ? eventsByKey.get(resolveEventKey(oldEvent ?? context)) : undefined;
    const story = legacyChapter || route === '#glavi' || oldEvent ? findStoryLocation(rawEventKey ?? oldEvent ?? context,
      sectionId ?? (legacyChapter && !eventKey && !themeTitles.has(context) ? context : undefined),
      event, legacyChapter?.id) : null;
    const themePage = route === '#glavi' && bookThemes.find(theme => theme.key === context);
    const page = route === '#glavi' && ['kultura', 'tradicii'].includes(context) ? context
      : themeTitles.has(route.slice(1)) ? route.slice(1) : undefined;
    const bookRoute = story ? bookPartHref(story.part)
      : themePage ? '#glavi/' + context
      : !page && (route === '#glavi' || ['#razgledai', '#vreme', '#reading'].includes(route)) ? '#glavi'
      : !page ? '#nachalo' : null;
    const sameSection = page && !document.getElementById(page).hidden;
    const bookWasOpen = !bookSection.hidden;
    showPage(page);
    if (!requestedRoute) {
      restorePosition(previousPosition ?? 0);
      return;
    }

    const anchor = story?.anchor
      ?? (context === 'spisak-2' ? 'book-late-chapters' : undefined);
    const heading = bookRoute && book.show(bookRoute, moveFocus && bookWasOpen, {
      anchor, last: lastLeaf, startClosed: bookRoute === '#nachalo' && !bookWasOpen
    });

    if (heading) {
      const target = anchor && document.getElementById(anchor);
      if (moveFocus && !keepBookFocus) {
        const spread = heading.closest('.book-reading');
        const focusTarget = target && spread?.contains(target) ? target : lastLeaf ? spread ?? heading : heading;
        focusTarget.focus({preventScroll: true});
      }
      if (bookRoute === '#nachalo' && !keepBookFocus) window.scrollTo(0, 0);
      else focusAt($('#nachalo'), false);
      if (moveFocus && !keepBookFocus && (story || themePage)) markDestination(target ?? heading);
    } else if (page) {
      const section = document.getElementById(page);
      const natureHeading = page === 'priroda' ? natureHeadings.get(context) : undefined;
      const topics = villageTabs.get(page);
      const previousTab = topics?.find(({panel}) => !panel.hidden);
      const selection = topics && selectVillageTab(topics, natureHeading ? 'reka' : context);
      const passage = context && document.getElementById(natureHeading ?? page + '-' + context);
      if (selection) {
        const title = document.getElementById(section.getAttribute('aria-labelledby'));
        const target = natureHeading ? passage : title;
        if (moveFocus) (fromTab ? selection.tab : target).focus({preventScroll: true});
        if (previousPosition !== undefined) restorePosition(previousPosition);
        else if (natureHeading) focusAt(target, false);
        else if (!fromTab) window.scrollTo(0, 0);
        if (sameSection && previousTab !== selection && !prefersReducedMotion.matches) {
          selection.panel.animate([{opacity: .82}, {opacity: 1}], {duration: 160, easing: 'ease-out'});
        }
        return;
      }
      if (previousPosition !== undefined) {
        restorePosition(previousPosition);
      } else if (passage) {
        if (moveFocus) passage.focus({preventScroll: true});
        const smooth = moveFocus && sameSection && !prefersReducedMotion.matches;
        const sectionStart = passage.closest('.topic-article, .village-intro') ?? passage;
        sectionStart.scrollIntoView({block: 'start', behavior: smooth ? 'smooth' : 'auto'});
        if (moveFocus) markDestination(passage.querySelector('h2, h3') ?? passage);
      } else {
        const title = document.getElementById(section.getAttribute('aria-labelledby'));
        if (moveFocus) title.focus({preventScroll: true});
        window.scrollTo(0, 0);
      }
    }
  }

  // Open the overview at the top when the address still points to the places list.
  if (location.hash === '#za-seloto/mesta') {
    history.replaceState(history.state, '', location.pathname + location.search);
  }
  sync(false);
  setupSectionSwipe(sectionLinks);
  window.addEventListener('popstate', () => sync(true, false, false, true));
  window.addEventListener('hashchange', () => {
    if (location.hash !== activeHash) sync(true);
  });
  window.addEventListener('scroll', () => recordPosition(), {passive: true});
}

function renderTopicPages() {
  const chaptersById = new Map(chapters.map(chapter => [chapter.id, chapter]));
  const renderTopic = ([title, ...paragraphs]) => `<section class="topic-subsection">
    <h4>${title}</h4>
    ${paragraphs.map(text => `<p>${emphasizeReading(text)}</p>`).join('')}
  </section>`;

  for (const grid of document.querySelectorAll('[data-topic-chapter]')) {
    const {id, sections} = chaptersById.get(grid.dataset.topicChapter);
    const featured = grid.closest('.topic-article').querySelector('[data-topic-featured]');
    if (featured) {
      featured.innerHTML = sections.slice(1, 3).map(renderTopic).join('');
      grid.innerHTML = [sections[0], ...sections.slice(3)].map(renderTopic).join('');
    } else {
      const topics = id === 'bit' ? sections.slice(0, 3) : sections;
      grid.innerHTML = topics.map(renderTopic).join('');
      if (id === 'bit') {
        const clothingTopic = grid.lastElementChild;
        clothingTopic.classList.add('clothing-topic');
        clothingTopic.append($('#traditional-clothing-photos'));
      }
    }
  }
}

function nextVillageFair() {
  const localDate = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Sofia', year: 'numeric', month: 'numeric', day: 'numeric'
  }).formatToParts(new Date());
  const {year, month, day} = Object.fromEntries(localDate.map(({type, value}) => [type, Number(value)]));
  const today = Date.UTC(year, month - 1, day);

  function firstSaturdayOfJune(year) {
    const june = new Date(Date.UTC(year, 5, 1));
    june.setUTCDate(1 + (13 - june.getUTCDay()) % 7);
    return june;
  }

  const thisYear = firstSaturdayOfJune(year);
  return thisYear.getTime() < today ? firstSaturdayOfJune(year + 1) : thisYear;
}

function setupTodayCards() {
  const address = $('#town-hall-address');
  const copy = $('#copy-town-hall-address');
  const status = $('#town-hall-copy-status');
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      status.textContent = 'Адресът е копиран.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'Адресът е маркиран за копиране.';
    }
  });

  const filters = $('#today-season-filters');
  const filterButtons = [...filters.querySelectorAll('button[data-season]')];
  const events = [...document.querySelectorAll('#today-events > [data-season]')];
  filters.hidden = false;
  filters.addEventListener('click', event => {
    const selected = event.target.closest('button[data-season]');
    if (!selected) return;
    const season = selected.dataset.season;
    for (const button of filterButtons) button.setAttribute('aria-pressed', String(button === selected));
    for (const item of events) item.hidden = season !== 'all' && !item.dataset.season.split(' ').includes(season);
  });

  const fair = nextVillageFair();
  const fairTime = $('#next-village-fair');
  fairTime.dateTime = fair.toISOString().slice(0, 10);
  fairTime.textContent = new Intl.DateTimeFormat('bg-BG', {dateStyle: 'long', timeZone: 'UTC'}).format(fair);
  fairTime.parentElement.hidden = false;
}

function setupLightbox() {
  const dialog = $('#lightbox');
  const image = $('#large-image');
  const caption = $('#lightbox-caption');
  const controls = $('#lightbox-controls');
  const count = controls.querySelector('.lightbox-count');
  let photos = [];
  let activeIndex = 0;
  let pendingIndex = 0;
  let request = 0;
  let touchStart;
  let opener;

  const sourceOf = photo => photo.querySelector('img')?.src ?? `assets/${photo.dataset.photo}.webp`;

  function showPhoto() {
    const photo = photos[activeIndex];
    const label = photo.dataset.caption;
    image.src = sourceOf(photo);
    image.alt = photo.querySelector('img')?.alt || label;
    caption.textContent = label;
    count.textContent = `${activeIndex + 1} / ${photos.length}`;
  }

  async function step(direction) {
    if (photos.length < 2) return;
    pendingIndex = (pendingIndex + direction + photos.length) % photos.length;
    const index = pendingIndex;
    const next = new Image();
    next.src = sourceOf(photos[index]);
    const sequence = ++request;
    try { await next.decode(); }
    catch {
      if (sequence === request) pendingIndex = activeIndex;
      return;
    }
    if (sequence !== request || !dialog.open) return;
    activeIndex = index;
    showPhoto();
    if (!prefersReducedMotion.matches) {
      image.animate([{opacity: .35}, {opacity: 1}], {duration: 180, easing: 'ease-out'});
    }
  }

  for (const frame of document.querySelectorAll('.species-frame')) {
    const button = document.createElement('button');
    const figure = frame.closest('figure');
    const label = figure.querySelector('figcaption span').textContent.trim();
    button.type = 'button';
    button.className = 'species-frame photo-button';
    button.dataset.photo = '';
    button.dataset.caption = [...figure.querySelector('figcaption').children]
      .map(node => node.textContent.trim()).filter(Boolean).join(' · ');
    button.setAttribute('aria-label', 'Увеличи снимката · ' + label);
    button.append(...frame.childNodes);
    frame.replaceWith(button);
  }

  document.addEventListener('click', event => {
    const target = event.target.closest('[data-photo]');
    if (!target || dialog.open) return;
    opener = target;
    touchStart = undefined;
    request++;
    const gallery = target.closest('[data-photo-gallery], .topic-article, .species-gallery');
    photos = gallery ? [...gallery.querySelectorAll('[data-photo]')] : [target];
    activeIndex = photos.indexOf(target);
    pendingIndex = activeIndex;
    controls.hidden = photos.length < 2;
    dialog.classList.toggle('lightbox-gallery', photos.length > 1);
    showPhoto();
    dialog.showModal();
    dialog.scrollTop = 0;
  });

  image.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.pointerType === 'mouse') return;
    touchStart = {x: event.clientX, y: event.clientY, id: event.pointerId};
    image.setPointerCapture(event.pointerId);
  });
  image.addEventListener('pointerup', event => {
    if (touchStart?.id !== event.pointerId) return;
    const horizontal = event.clientX - touchStart.x;
    const vertical = event.clientY - touchStart.y;
    touchStart = undefined;
    if (Math.abs(horizontal) > 40 && Math.abs(horizontal) > Math.abs(vertical) * 1.4) {
      step(-Math.sign(horizontal));
    }
  });
  image.addEventListener('pointercancel', () => { touchStart = undefined; });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    request++;
    touchStart = undefined;
    if (opener?.isConnected && !opener.closest('[hidden]') &&
        (document.activeElement === document.body || dialog.contains(document.activeElement))) {
      opener.focus({preventScroll: true});
    }
    opener = undefined;
  });

  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
    const button = event.target.closest('[data-photo-step]');
    if (button) step(Number(button.dataset.photoStep));
  });

  dialog.addEventListener('keydown', event => {
    if (photos.length < 2 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const direction = {ArrowLeft: -1, ArrowRight: 1}[event.key];
    if (!direction) return;
    event.preventDefault();
    step(direction);
  });
}

renderTopicPages();
setupTodayCards();
setupNavigation();
setupLightbox();
