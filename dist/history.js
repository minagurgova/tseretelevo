const featuredEvents = {
  '1876': ['Априлското въстание', 'Георги Петков, познат като Комитата, представлявал Думанлий на събранието в Оборище.'],
  '1945': ['Стопанството', 'През октомври 69 души се събират в общината и решават да образуват земеделско стопанство.'],
  '1869': ['Училището', 'Около двайсет деца учели в една стая в двора на Илия Койчев.'],
  '1934': ['Името', 'Думанлий приема името на княз Алексей Церетелев.'],
  '1958': ['Новата сграда на читалището', 'Първото представление в новата сграда събира пари за магнетофон.'],
  '1988': ['Селото през 1988 г.', 'Един километър дели Неделево от Церетелево. Пътят пресича Пясъчник и води към стария мегдан.']
};

const addedEvents = {
  '1876': [
    {key: '1882', year: '1882', title: 'Новият храм', teaser: 'На мястото на първата църква е завършен по-просторен храм.', chapter: 'hram'},
    {key: '1893', year: '1893', title: 'Кметството', teaser: 'Лазар Тотев е посочен като кмет през 1893 г., а Георги Иванов Найденов — през 1894 г.', chapter: 'kmetstvo'},
    {key: '1900', year: 'Около 1900 г.', title: 'Пясъчник', teaser: 'Край реката работели воденици, а от водата зависели градините и поминъкът на много семейства.', chapter: 'reka'}
  ],
  '1939': [
    {key: '1941–1944', year: '1941–1944', title: 'Партизанското движение', teaser: 'Местни жители се присъединяват към партизанските отряди или им помагат с храна, дрехи и подслон.', chapter: 'saprotiva'}
  ],
  '1986': [
    {key: 'obichai', year: 'Спомени до 1988 г.', title: 'Бит и обичаи', teaser: 'Неделното хоро, коледуването и лазаруването събирали млади и възрастни. С преселването към града някои от тези обичаи започнали да се губят.', chapter: 'bit'}
  ]
};

function eventEntries() {
  return [
    {key: 'zaselvane', year: '', title: 'Заселването', teaser: 'Според местното предание преди около три века в местността Смокинарника, югоизточно от днешното Церетелево, се намирало селището Кючук Стамбул („Малкия Истанбул“).', chapter: 'koreni'},
    ...timeline.flatMap(([year, title, summary, chapter]) => {
      const [short, teaser] = featuredEvents[year] ?? [title, summary];
      return [{key: year, year, title: short, teaser, chapter}, ...(addedEvents[year] ?? [])];
    })
  ];
}

const resolveEventKey = key => key === '1892' ? '1882' : key;

const bookPartHref = part => '#glavi/' + encodeURIComponent(part.key);
const bookPartTitleId = part => 'book-title-' + part.passages[0].id;
const bookContentsPeriods = [
  {date: 'До 1878 г.', next: '1882'},
  {date: '1882–1939 г.', next: '1941–1944'},
  {date: '1941–1988 г.'}
];

const bookThemes = [
  {key: 'stari-sgradi', title: 'Старите сгради', sections: [['1865–1867', 1], ['1869', 1], ['1869', 2], ['1893', 2]]},
  {key: 'novi-sgradi', title: 'По-новите сгради', sections: [['1865–1867', 2], ['1929', 4], ['1939', 2], ['1958', 5]]}
];

function setupVillageBook(events, navigate, saveBookmark, rememberReading) {
  const book = $('#nachalo');
  const jacket = book.querySelector('.book-jacket-button');
  const cover = book.querySelector('.book-jacket');
  const lining = cover.querySelector('.book-jacket-lining');
  const stage = book.querySelector('.book-stage');
  const corners = stage.querySelectorAll('[data-book-corner]');
  const leftCorner = stage.querySelector('[data-book-corner="-1"]');
  const content = $('#book-page-content');
  const controls = book.querySelector('.book-controls');
  const status = controls.querySelector('.book-position');
  const contentsLink = controls.querySelector('.book-contents');
  const ribbon = stage.querySelector('.book-ribbon');
  const introduction = $('#book-introduction').innerHTML;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const hoverLift = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
  const wide = matchMedia('(min-width: 760px)');
  const firstStoryHref = bookPartHref(villageStory[0]);
  const routes = ['#nachalo', '#glavi', firstStoryHref, ...bookThemes.map(theme => '#glavi/' + theme.key)];
  const storyIndex = routes.indexOf(firstStoryHref);
  const partsByHref = new Map(villageStory.map(part => [bookPartHref(part), part]));
  const ends = bookContentsPeriods.map(({next}) =>
    next ? villageStory.findIndex(part => part.key === next) : villageStory.length
  );
  const eventByKey = new Map(events.map(event => [event.key, event]));
  const chapterById = new Map(chapters.map(chapter => [chapter.id, chapter]));
  function contentsPage() {
    return readingSpread(`<h1 id="book-contents-title" tabindex="-1">Съдържание</h1>
      ${bookContentsPeriods.map(({date}, i) => `<section class="book-toc-group${i === 2 ? ' book-toc-facing' : ''}">
        <h2${i === 2 ? ' id="book-late-chapters" tabindex="-1"' : ''}>${date}</h2>
        <ol class="period-links">
          ${villageStory.slice(ends[i - 1] ?? 0, ends[i]).map(part => `<li><a href="${bookPartHref(part)}">
            <span>${part.date}</span><strong>${part.title}</strong>
          </a></li>`).join('')}
        </ol>
      </section>`).join('')}`, 'book-toc', 'Съдържание');
  }

  function readingSpread(markup, kind = 'book-chapter', label = 'История на Церетелево') {
    return `<section class="book-spread book-reading ${kind}" tabindex="-1" aria-label="${label}">
      <div class="book-reading-window">
        <article ${kind === 'book-chapter' ? 'id="page"' : ''} class="paper book-reading-columns">
          ${markup}
          <span class="book-reading-end" aria-hidden="true"></span>
        </article>
      </div>
      <span class="book-running-title" aria-hidden="true"></span>
      <div class="book-folios" aria-hidden="true"><span></span><span></span></div>
    </section>`;
  }

  function themeSpread(theme) {
    return readingSpread(`<h1 id="book-theme-title" tabindex="-1">${theme.title}</h1>
      <div class="prose">${theme.sections.map(([key, number]) => {
        const event = eventByKey.get(key);
        const [title, ...paragraphs] = chapterById.get(event.chapter).sections[number - 1];
        return `<section><h2>${title}</h2>
          ${paragraphs.map(paragraph => `<p>${emphasizeReading(paragraph)}</p>`).join('')}
        </section>`;
      }).join('')}</div>`, 'book-theme', 'Тематични страници');
  }

  let current = -1;
  let swipe;
  let suppressedCorner;
  let turn;
  let queuedStep;
  let reading;
  let measureFrame = 0;
  let coverAnimation;
  let coverDrag;
  let coverAngle = 0;

  const currentSpread = () => content.firstElementChild;
  const openCoverAngle = () => wide.matches ? -180 : -95;
  const coverDepth = () => cover.offsetWidth / Number.parseFloat(getComputedStyle(stage).perspective);

  function setJacketState(state) {
    book.dataset.bookState = state;
    const open = state === 'open';
    content.inert = !open;
    controls.inert = !open;
    corners.forEach(corner => { corner.inert = !open; });
    ribbon.inert = !open;
    jacket.inert = open;
    jacket.setAttribute('aria-expanded', String(open));
  }

  function resetJacket(state) {
    coverAnimation?.cancel();
    coverAnimation = undefined;
    coverDrag = undefined;
    coverAngle = 0;
    setJacketState(state);
    cover.style.removeProperty('transform');
    cover.style.removeProperty('--jacket-lift');
    lining.replaceChildren();
  }

  function prepareJacket() {
    measureReading();
    if (wide.matches) lining.replaceChildren(snapshotSpread(currentSpread()));
    setJacketState('opening');
  }

  function pullCommits(distance, width, elapsed) {
    return distance >= width * .24 || (distance >= 32 && distance / Math.max(1, elapsed) > .42);
  }

  function coverFrame(angle, depth) {
    return {transform: leafTransform(angle, depth), '--jacket-lift': paperSwing(angle) * .6};
  }

  function rotateJacket(angle, depth) {
    coverAngle = angle;
    const frame = coverFrame(angle, depth);
    cover.style.transform = frame.transform;
    cover.style.setProperty('--jacket-lift', frame['--jacket-lift']);
  }

  function settleJacket(open) {
    const finish = () => {
      resetJacket(open ? 'open' : 'closed');
      if (!book.hidden) {
        const destination = open ? content.querySelector('#book-title') : jacket;
        destination?.focus({preventScroll: true});
      }
    };
    if (reducedMotion.matches) {
      finish();
      return;
    }
    const end = open ? openCoverAngle() : 0;
    const depth = coverDepth();
    const frames = Array.from({length: 11}, (_, index) =>
      coverFrame(coverAngle + (end - coverAngle) * index / 10, depth));
    const duration = Math.max(250, Math.abs(end - coverAngle) * (open ? 4.1 : 3.2));
    const animation = cover.animate(frames, {
      duration, easing: open ? 'cubic-bezier(.42,.03,.20,1)' : 'cubic-bezier(.24,.57,.34,1)', fill: 'both'
    });
    coverAnimation = animation;
    animation.finished.then(() => {
      if (coverAnimation === animation) finish();
    }, () => {});
  }

  jacket.addEventListener('click', () => {
    if (book.dataset.bookState !== 'closed') return;
    coverAngle = hoverLift.matches && jacket.matches(':hover') ? -7 : 0;
    prepareJacket();
    settleJacket(true);
  });
  jacket.addEventListener('pointerdown', event => {
    if (reducedMotion.matches || book.dataset.bookState !== 'closed' || !event.isPrimary || event.button !== 0) return;
    coverDrag = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      width: cover.offsetWidth, started: performance.now(),
      depth: coverDepth()
    };
  });
  jacket.addEventListener('pointermove', event => {
    if (coverDrag?.id !== event.pointerId) return;
    const distance = coverDrag.x - event.clientX;
    if (book.dataset.bookState === 'closed') {
      if (Math.abs(event.clientY - coverDrag.y) > 10 && Math.abs(event.clientY - coverDrag.y) > Math.abs(distance)) {
        coverDrag = undefined;
        return;
      }
      if (distance < 9) return;
      jacket.setPointerCapture(event.pointerId);
      prepareJacket();
    }
    const angle = -Math.min(wide.matches ? 168 : 83, Math.max(0, distance - 9) / coverDrag.width * 154);
    rotateJacket(angle, coverDrag.depth);
  });
  function releaseJacket(event) {
    if (coverDrag?.id !== event.pointerId) return;
    const {x, width, started} = coverDrag;
    coverDrag = undefined;
    if (book.dataset.bookState === 'opening') {
      settleJacket(event.type === 'pointerup' && pullCommits(x - event.clientX, width, performance.now() - started));
    }
  }
  jacket.addEventListener('pointerup', releaseJacket);
  jacket.addEventListener('pointercancel', releaseJacket);
  jacket.addEventListener('lostpointercapture', releaseJacket);
  jacket.addEventListener('dragstart', event => event.preventDefault());
  jacket.addEventListener('pointerleave', () => {
    if (book.dataset.bookState === 'closed') coverDrag = undefined;
  });

  function snapshotSpread(spread) {
    const snapshot = spread.cloneNode(true);
    snapshot.removeAttribute('id');
    snapshot.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
    snapshot.style.width = spread.offsetWidth + 'px';
    snapshot.style.height = spread.offsetHeight + 'px';
    return snapshot;
  }

  function clearTurn() {
    queuedStep = undefined;
    if (!turn) return;
    cancelAnimationFrame(turn.frame);
    turn.animations.forEach(animation => animation.cancel());
    turn.overlay.remove();
    turn = undefined;
  }

  function prepareTurn(direction) {
    clearTurn();
    if (reducedMotion.matches || !stage.clientHeight) return;
    const bounds = stage.getBoundingClientRect();
    if (bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
    const spread = currentSpread();
    const snapshot = snapshotSpread(spread);
    const overlay = document.createElement('div');
    overlay.className = 'book-turn-overlay';
    overlay.inert = true;
    overlay.setAttribute('aria-hidden', 'true');
    const backdrop = document.createElement('div');
    backdrop.className = 'book-turn-backdrop';
    const shade = document.createElement('div');
    shade.className = 'book-turn-shade';
    const leaf = document.createElement('div');
    leaf.className = 'book-leaf';
    leaf.dataset.direction = direction;
    const front = document.createElement('div');
    front.className = 'book-leaf-face book-leaf-front';
    const back = document.createElement('div');
    back.className = 'book-leaf-face book-leaf-back';
    front.append(snapshot);
    leaf.append(front, back);
    overlay.append(backdrop, shade, leaf);
    stage.append(overlay);
    const leafWidth = bounds.width / (wide.matches ? 2 : 1);
    const perspective = Number.parseFloat(getComputedStyle(stage).perspective);
    const hinge = wide.matches ? 50 : direction === 1 ? 0 : 100;
    turn = {overlay, backdrop, shade, leaf, back, angle: 0, frame: 0, animations: [],
      depth: leafWidth / perspective, hinge, span: leafWidth / bounds.width * 100, direction};
  }

  function paperSwing(angle) {
    return Math.max(0, Math.sin(Math.abs(angle) * Math.PI / 180));
  }

  function leafTransform(angle, depth) {
    // Compensate for perspective at the outside edge so the sheet fits the frame.
    const height = 1 - depth * paperSwing(angle);
    return `rotateY(${angle}deg) scaleY(${height})`;
  }

  function leafShadow(angle, {hinge, span, direction}) {
    const edge = hinge + direction * span * Math.cos(angle * Math.PI / 180);
    return {left: `${edge}%`, opacity: paperSwing(angle) * .54};
  }

  function rotateLeaf(amount) {
    if (!turn) return;
    turn.angle = amount;
    if (turn.frame) return;
    turn.frame = requestAnimationFrame(() => {
      turn.leaf.style.transform = leafTransform(turn.angle, turn.depth);
      turn.leaf.style.setProperty('--paper-bend', paperSwing(turn.angle));
      Object.assign(turn.shade.style, leafShadow(turn.angle, turn));
      turn.frame = 0;
    });
  }

  function settleTurn(direction, committed) {
    if (!turn) return;
    const departing = turn;
    cancelAnimationFrame(departing.frame);
    const desktop = wide.matches;
    const endAngle = committed ? -direction * (desktop ? 180 : 90) : 0;
    const duration = committed ? Math.max(260, 535 - Math.abs(departing.angle) * 1.8) : 245;
    const timing = {duration, easing: 'cubic-bezier(.27,.12,.25,1)', fill: 'both'};

    if (committed) {
      const incoming = currentSpread();
      if (desktop) departing.back.append(snapshotSpread(incoming));
      departing.animations.push(departing.backdrop.animate(
        [{opacity: 1}, {opacity: 1, offset: .14}, {opacity: 0, offset: .84}, {opacity: 0}], timing
      ));
    }

    const angles = Array.from({length: 9}, (_, index) =>
      departing.angle + (endAngle - departing.angle) * index / 8);
    const animation = departing.leaf.animate(
      angles.map(angle => ({transform: leafTransform(angle, departing.depth), '--paper-bend': paperSwing(angle)})), timing
    );
    const shadowFrames = angles.map(angle => leafShadow(angle, departing));
    shadowFrames.at(-1).opacity = 0;
    departing.animations.push(animation, departing.shade.animate(shadowFrames, timing));
    animation.finished.then(() => {
      if (turn !== departing) return;
      const next = queuedStep;
      clearTurn();
      if (next && !book.hidden) step(next.direction, next.keepFocus);
    }, () => {});
  }

  function leafOfRect(rect, trackLeft) {
    return Math.max(0, Math.floor((rect.left - trackLeft + reading.gap / 2) / reading.pitch));
  }

  function leafOf(element) {
    const rect = element.getClientRects()[0];
    return rect ? leafOfRect(rect, reading.track.getBoundingClientRect().left) : 0;
  }

  function paintReading(leaf) {
    reading.first = Math.floor(Math.min(leaf, reading.count - 1) / reading.visible) * reading.visible;
    reading.track.style.setProperty('--reading-offset', `${-reading.first * reading.pitch}px`);
    reading.folios.forEach((folio, index) => {
      const shown = index < reading.visible && reading.first + index < reading.count;
      folio.textContent = shown ? String(reading.first + index + 1) : '';
    });
    const trackLeft = reading.track.getBoundingClientRect().left;
    const firstLeaf = element => {
      const rect = element.getClientRects()[0];
      return rect ? leafOfRect(rect, trackLeft) : -1;
    };
    reading.landmark = reading.landmarks.find(element => firstLeaf(element) === reading.first)
      ?? reading.landmarks.find(element =>
        [...element.getClientRects()].some(rect => leafOfRect(rect, trackLeft) === reading.first)
      );
    const chapter = reading.landmark?.closest('[data-book-part]');
    reading.runningTitle.textContent = chapter?.querySelector('.book-part-title').textContent ?? '';
    const progress = current === storyIndex ? reading.first / Math.max(1, reading.count - reading.visible) : 0;
    stage.style.setProperty('--book-progress', Math.min(1, progress));
    for (const control of reading.track.querySelectorAll('a, button')) {
      const leaf = leafOfRect(control.getBoundingClientRect(), trackLeft);
      control.tabIndex = leaf >= reading.first && leaf < reading.first + reading.visible ? 0 : -1;
    }
  }

  function storyBookmark() {
    const landmark = reading.landmark;
    const anchor = landmark?.matches('[data-story-anchor], .book-part-title') ? landmark
      : reading.landmarks.find(element => element.matches('[data-story-anchor]') && leafOf(element) === reading.first);
    const part = (anchor ?? landmark)?.closest('[data-book-part]');
    return part ? part.dataset.bookPart + (anchor?.matches('[data-story-anchor]') ? '/' + anchor.id : '') : firstStoryHref;
  }

  function measureReading({anchor, last = false} = {}) {
    if (!reading) return;
    const {track, end, landmark, viewport} = reading;
    const style = getComputedStyle(track);
    reading.visible = Number(style.columnCount);
    reading.gap = Number.parseFloat(style.columnGap);
    reading.pitch = (track.getBoundingClientRect().width + reading.gap) / reading.visible;
    if (!reading.pitch) return;

    const fullHeight = viewport.clientHeight;
    if (!fullHeight) return;
    const measureAt = height => {
      track.style.setProperty('--reading-flow-height', height + 'px');
      return {height, count: leafOf(end) + 1, tail: end.getBoundingClientRect().top - track.getBoundingClientRect().top};
    };
    const full = measureAt(fullHeight);
    let best = full;
    const limit = Math.ceil(full.count / reading.visible) * reading.visible;
    if (reading.balance && (full.count < limit || (full.count > 1 && full.tail < fullHeight * .42))) {
      // Keep well-filled leaves at their full height. Reflow only sparse endings,
      // with the same number of page turns and no change to the physical spread.
      let low = Math.floor(fullHeight * (full.count === 1 ? .46 : .66));
      let high = fullHeight;
      while (high - low > 5) {
        const height = Math.floor((low + high) / 2);
        if (measureAt(height).count > limit) low = height;
        else high = height;
      }
      const quality = ({height, count, tail}) =>
        height + Math.min(tail, fullHeight * .52) * 1.65 - (limit - count) * fullHeight * .72;
      for (const fraction of [0, .33, .67]) {
        const candidate = measureAt(Math.round(high + (fullHeight - high) * fraction));
        if (candidate.count <= limit && quality(candidate) > quality(best)) best = candidate;
      }
    }
    track.style.setProperty('--reading-flow-height', best.height + 'px');
    reading.count = best.count;
    const target = anchor ? document.getElementById(anchor) : document.activeElement;
    paintReading(last ? reading.count - 1
      : target && track.contains(target) ? leafOf(target)
      : landmark?.isConnected ? leafOf(landmark) : reading.first);
    updateControls();
  }

  function queueMeasurement() {
    if (!reading || measureFrame) return;
    measureFrame = requestAnimationFrame(() => {
      measureFrame = 0;
      measureReading();
    });
  }

  function adjacentRoute(direction) {
    if (current > storyIndex) return direction < 0 ? '#glavi' : undefined;
    if (current === storyIndex && direction > 0) return undefined;
    return routes[current + direction];
  }

  function hasStep(direction) {
    if (reading && reading.first + direction * reading.visible >= 0
        && reading.first + direction * reading.visible < reading.count) return true;
    return Boolean(adjacentRoute(direction));
  }

  const atOpeningSpread = () => current === 0 && reading?.first === 0;

  function updateControls() {
    const canClose = atOpeningSpread();
    leftCorner.setAttribute('aria-label', canClose ? 'Затворете книгата' : 'Предишна страница');
    leftCorner.title = canClose ? 'Затворете книгата' : '';
    book.querySelectorAll('[data-book-step]').forEach(button => {
      const direction = Number(button.dataset.bookStep);
      button.setAttribute('aria-disabled', String(!hasStep(direction)));
    });
    stage.classList.toggle('can-close-cover', canClose);
    stage.classList.toggle('can-turn-back', hasStep(-1));
    stage.classList.toggle('can-turn-forward', hasStep(1));
    if (reading) {
      const start = reading.first + 1;
      const end = Math.min(reading.first + reading.visible, reading.count);
      const pages = start === end ? String(start) : `${start}–${end}`;
      status.textContent = `${pages} / ${reading.count}`;
      status.setAttribute('aria-label', `Страници ${pages} от ${reading.count} в книгата`);
    } else {
      status.textContent = `${current + 1} / ${routes.length}`;
      status.setAttribute('aria-label', `Част ${current + 1} от ${routes.length} в книгата`);
    }
    if (current === 1) contentsLink.setAttribute('aria-current', 'page');
    else contentsLink.removeAttribute('aria-current');
  }

  function stageBackdrop() {
    if (!turn) return;
    turn.backdrop.append(snapshotSpread(currentSpread()));
  }

  function show(href, animate, article) {
    const part = partsByHref.get(href);
    const index = part ? storyIndex : routes.indexOf(href);
    if (index < 0) return null;
    if (article.startClosed) {
      resetJacket('closed');
      animate = false;
    } else if (index !== 0 && content.inert) {
      resetJacket('open');
      animate = false;
    }
    const titleId = part ? bookPartTitleId(part) : undefined;
    const options = {...article, anchor: article.anchor ?? titleId};
    if (!animate) clearTurn();

    if (index !== current) {
      const direction = Math.sign(index - current);
      if (animate && (!turn || turn.animations.length)) prepareTurn(direction);
      stageBackdrop();
      current = index;
      if (current === 0) content.innerHTML = readingSpread(introduction, 'book-introduction', 'Церетелево');
      else if (current === 1) content.innerHTML = contentsPage();
      else if (current === storyIndex) content.innerHTML = readingSpread(villageStory.map(storyMarkup).join(''));
      else content.innerHTML = themeSpread(bookThemes[current - storyIndex - 1]);

      const viewport = content.querySelector('.book-reading-window');
      const track = viewport.querySelector('.book-reading-columns');
      reading = {
        track, viewport, end: track.querySelector('.book-reading-end'),
        landmarks: [...track.querySelectorAll('h1, h2, h3, p, figure, li')],
        runningTitle: content.querySelector('.book-running-title'),
        folios: [...content.querySelectorAll('.book-folios span')], first: 0, balance: current > storyIndex
      };
      measureReading(options);
      if (animate) settleTurn(direction, true);
    } else if (options.anchor || options.last) {
      clearTurn();
      measureReading(options);
    }
    if (current === storyIndex && reading.count) rememberReading(storyBookmark());
    if (content.inert) return jacket;
    return titleId ? document.getElementById(titleId) : currentSpread().querySelector('h1');
  }

  function step(direction, keepFocus = false) {
    if (content.inert) return;
    if (turn?.animations.length) {
      queuedStep = {direction, keepFocus};
      return;
    }
    const leaf = reading && reading.first + direction * reading.visible;
    if (reading && leaf >= 0 && leaf < reading.count) {
      if (!turn || turn.animations.length) prepareTurn(direction);
      stageBackdrop();
      paintReading(leaf);
      if (current === storyIndex) {
        const bookmark = storyBookmark();
        saveBookmark(bookmark);
        rememberReading(bookmark);
      }
      updateControls();
      settleTurn(direction, true);
      if (!keepFocus) currentSpread().focus({preventScroll: true});
      book.scrollIntoView({block: 'start'});
      return;
    }
    const target = adjacentRoute(direction);
    if (target) {
      navigate(target, keepFocus, direction < 0);
    } else if (direction < 0 && atOpeningSpread()) {
      coverAngle = openCoverAngle();
      if (!reducedMotion.matches) prepareJacket();
      settleJacket(false);
    }
  }

  window.addEventListener('resize', () => {
    swipe = undefined;
    stage.classList.remove('is-turning');
    clearTurn();
    if (book.dataset.bookState === 'opening') resetJacket('open');
    queueMeasurement();
  });
  reducedMotion.addEventListener('change', () => {
    swipe = undefined;
    stage.classList.remove('is-turning');
    clearTurn();
    if (reducedMotion.matches && book.dataset.bookState === 'opening') resetJacket('open');
  });
  document.fonts.ready.then(queueMeasurement);
  content.addEventListener('load', queueMeasurement, true);
  content.addEventListener('toggle', queueMeasurement, true);
  content.addEventListener('focusin', event => {
    if (!reading?.track.contains(event.target) || !reading.pitch) return;
    const leaf = leafOf(event.target);
    if (leaf >= reading.first && leaf < reading.first + reading.visible) return;
    paintReading(leaf);
    updateControls();
  });

  book.addEventListener('click', event => {
    const corner = event.target.closest('[data-book-corner]');
    if (corner) {
      const skip = event.detail && corner === suppressedCorner;
      suppressedCorner = undefined;
      if (!skip) step(Number(corner.dataset.bookCorner));
      return;
    }
    const button = event.target.closest('[data-book-step]');
    if (button && button.getAttribute('aria-disabled') !== 'true') step(Number(button.dataset.bookStep), true);
  });
  book.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const direction = {ArrowLeft: -1, ArrowRight: 1}[event.key];
    if (!direction) return;
    event.preventDefault();
    step(direction, controls.contains(event.target));
  });

  stage.addEventListener('pointerdown', event => {
    const corner = event.target.closest('[data-book-corner]');
    if (content.inert || turn?.animations.length || !event.isPrimary || event.button !== 0
        || (!corner && event.target.closest('a, button, summary'))) return;
    suppressedCorner = undefined;
    // On touchscreens the middle of the spread switches site sections. The edges turn the book.
    if (event.pointerType === 'touch' && !wide.matches && !corner) return;
    if (event.pointerType === 'mouse' && !corner && event.target.closest('h1, h2, p, dl')) return;
    swipe = {id: event.pointerId, x: event.clientX, y: event.clientY, corner, direction: 0, started: performance.now()};
  });
  stage.addEventListener('pointermove', event => {
    if (swipe?.id !== event.pointerId) return;
    const delta = event.clientX - swipe.x;
    if (!swipe.direction) {
      const vertical = Math.abs(event.clientY - swipe.y);
      if (vertical > 12 && vertical > Math.abs(delta)) {
        swipe = undefined;
        return;
      }
      const direction = -Math.sign(delta);
      const closing = direction < 0 && swipe.corner === leftCorner && atOpeningSpread();
      if (Math.abs(delta) < 12 || (!closing && !hasStep(direction))) return;
      if (swipe.corner && direction !== Number(swipe.corner.dataset.bookCorner)) return;
      swipe.direction = direction;
      stage.setPointerCapture(event.pointerId);
      stage.classList.add('is-turning');
      swipe.pageWidth = stage.clientWidth / (wide.matches ? 2 : 1);
      swipe.closing = closing;
      if (closing) {
        if (!reducedMotion.matches) {
          prepareJacket();
          swipe.depth = coverDepth();
        }
      } else {
        prepareTurn(direction);
      }
    }
    const distance = Math.max(0, -delta * swipe.direction - 12);
    if (swipe.closing) {
      if (!reducedMotion.matches) {
        rotateJacket(Math.min(-7, openCoverAngle() + distance / swipe.pageWidth * 180), swipe.depth);
      }
      return;
    }
    const angle = Math.min(wide.matches ? 110 : 78, distance / swipe.pageWidth * 160);
    rotateLeaf(-swipe.direction * angle);
  });
  function dropPage(event) {
    if (swipe?.id !== event.pointerId) return;
    const {corner, direction, x, pageWidth, started, closing} = swipe;
    swipe = undefined;
    stage.classList.remove('is-turning');
    if (!direction) return;
    suppressedCorner = corner;
    const committed = event.type === 'pointerup'
      && pullCommits((x - event.clientX) * direction, pageWidth, performance.now() - started);
    if (closing) {
      settleJacket(!committed);
    } else if (committed) {
      step(direction);
    } else {
      settleTurn(direction, false);
    }
  }
  stage.addEventListener('pointerup', dropPage);
  stage.addEventListener('pointercancel', dropPage);
  stage.addEventListener('lostpointercapture', dropPage);
  stage.addEventListener('pointerleave', event => {
    if (swipe?.id === event.pointerId && !swipe.direction) swipe = undefined;
  });
  stage.addEventListener('dragstart', event => {
    if (swipe) event.preventDefault();
  });

  controls.hidden = false;
  show('#nachalo', false, {startClosed: true});
  return {
    show, refresh: queueMeasurement,
    setBookmark(href) {
      ribbon.hidden = !href;
      if (href) ribbon.href = href;
    }
  };
}

function squarePlan() {
  return `<figure class="square-overview">
    <figcaption>Сградите около парка през 1988 г.</figcaption>
    <div class="square-plan">
      <span class="square-north">Здравният дом</span>
      <span class="square-west">Читалището</span>
      <span class="square-centre">Паркът</span>
      <span class="square-east">Стопанството</span>
      <span class="square-south">Кметството и пощата</span>
    </div>
  </figure>`;
}
