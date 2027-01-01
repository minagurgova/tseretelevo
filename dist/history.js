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

const bookThemes = [
  {key: 'stari-sgradi', title: 'Старите сгради', sections: [['1865–1867', 1], ['1869', 1], ['1869', 2], ['1893', 2]]},
  {key: 'novi-sgradi', title: 'По-новите сгради', sections: [['1865–1867', 2], ['1929', 4], ['1939', 2], ['1958', 5]]}
];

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

const historyPreviews = {
  zaselvane: {
    summary: 'Местните предания свързват началото на Думанлий със старо селище в Смокинарника. По-късно близостта на Пясъчник определя поминъка на много семейства.',
    label: 'Преданията за заселването'
  },
  '1865–1867': {
    summary: 'Жителите на Думанлий събират средства за първата си църква. През 1869 г. около двайсет деца започват да учат в една стая в двора на Илия Койчев.',
    label: 'Как започва училището',
    anchor: 'parvoto-uchilishte',
    quote: 'parvoto-uchilishte'
  },
  '1876': {
    summary: 'В Думанлий се създава революционен комитет. Жители на селото пренасят писма, събират средства и търсят съмишленици.',
    label: 'Подготовката в Думанлий',
    anchor: 'podgotovkata-1876'
  },
  '1882': {
    summary: 'През 1882 г. майстори от Янина завършват новия храм. В него пренасят иконите, създадени от Стефан Андонов за първата църква.',
    label: 'Стенописите и старите икони',
    anchor: 'stenopisite',
    image: ['church', 'Църквата „Свети Димитрий“ днес', 1800, 1201]
  },
  '1893': {
    summary: 'Край Пясъчник работят воденици, а в селото се развиват занаяти. Войните прекъсват този ритъм и оставят следи в местната памет.',
    label: 'За водениците по Пясъчник',
    anchor: 'vodenitsite'
  },
  '1919': {
    summary: 'Младежите създават читалище „Пробуда“. След земетресението през 1928 г. селото се заема да построи училище.',
    label: 'Читалнята и първите представления',
    anchor: 'chitalnyata'
  },
  '1930': {
    summary: 'През 1934 г. Думанлий приема името на княз Алексей Церетелев. В края на десетилетието селото вече има здравен дом.',
    label: 'Как Думанлий става Церетелево',
    anchor: 'imeto'
  },
  '1941–1944': {
    summary: 'Някои жители се присъединяват към партизански отряди, а други им помагат с храна, дрехи и подслон.',
    label: 'Участниците и техните помагачи'
  },
  '1945': {
    summary: 'През октомври 1945 г. жители на Церетелево решават да създадат земеделско стопанство. През следващите години се променят работата в селото и достъпът до здравни грижи.',
    label: 'Началото на земеделското стопанство',
    anchor: 'uchreditelite'
  },
  '1956': {
    summary: 'През 1958 г. читалището получава собствен салон. С приходите от първата постановка самодейците купуват магнетофон.',
    label: 'Първото представление в новия салон',
    anchor: 'mechi-san',
    image: ['chitalishte', 'Читалището в Церетелево днес', 1800, 1200]
  },
  '1970': {
    summary: 'Стопанството продължава да се развива, а през 1986 г. е направена първата копка на паметника.',
    label: 'Историята на паметника',
    anchor: 'pametnikat'
  },
  '1988': {
    summary: 'Пътят от Неделево пресича Пясъчник и води към стария мегдан. В разказа на Божил Тодоров около парка се срещат всекидневието и спомените на селото.',
    label: 'Разходка до стария мегдан',
    anchor: 'parkat'
  }
};

const historyCardId = part => 'istorija-' + part.passages[0].id;
const historyCardHref = part => '#nachalo/' + encodeURIComponent(part.key);

function setupHistoryTimeline(events) {
  const section = $('#nachalo');
  const index = section.querySelector('.history-index');
  const indexToggle = index.querySelector('.history-index-toggle');
  const list = $('#history-index-list');
  const timeline = section.querySelector('.history-events');
  const dialog = $('#history-detail');
  const detailTitle = $('#history-detail-title');
  const detailDate = $('#history-detail-date');
  const detailContent = dialog.querySelector('.history-detail-content');
  const closeButton = dialog.querySelector('.history-detail-close');
  const resume = section.querySelector('.history-resume');
  const eventsByKey = new Map(events.map(event => [event.key, event]));
  const chaptersById = new Map(chapters.map(chapter => [chapter.id, chapter]));
  let opener;
  let activeLink;
  let frame = 0;

  list.innerHTML = villageStory.map(part => `<li><a href="${historyCardHref(part)}">
    <span>${part.date}</span><strong>${part.title}</strong>
  </a></li>`).join('');

  timeline.innerHTML = villageStory.map(part => {
    const {summary, label, quote, image} = historyPreviews[part.key];
    const quotation = part.passages.find(passage => passage.id === quote)?.quote;
    return `<li class="history-event" id="${historyCardId(part)}">
      <article class="history-card${image ? ' history-card-with-photo' : ''}">
        <div class="history-card-copy">
          <p class="history-date">${part.date}</p>
          <h2 tabindex="-1">${part.title}</h2>
          <p class="history-card-summary">${summary}</p>
          ${quotation ? `<blockquote><p>„${quotation[0]}“</p><footer>${quotation[1]} · спомен за първото училище</footer></blockquote>` : ''}
          <button type="button" class="history-read-more" data-history-part="${part.key}" aria-haspopup="dialog">
            ${label} <span aria-hidden="true">→</span>
          </button>
        </div>
        ${image ? `<figure class="history-card-photo">
          <img src="assets/${image[0]}.webp" width="${image[2]}" height="${image[3]}" alt="${image[1]}" loading="lazy" decoding="async">
          <figcaption>${image[1]}</figcaption>
        </figure>` : ''}
      </article>
    </li>`;
  }).join('');

  const links = [...list.querySelectorAll('a')];
  const cards = [...timeline.children];
  const cardsByKey = new Map(villageStory.map((part, i) => [part.key, cards[i]]));

  function setActive(link) {
    if (activeLink === link) return;
    activeLink?.removeAttribute('aria-current');
    activeLink = link;
    activeLink.setAttribute('aria-current', 'location');
  }

  function updateActive() {
    frame = 0;
    if (section.hidden || dialog.open) return;
    const top = document.querySelector('.site-header').getBoundingClientRect().bottom + 24;
    const next = cards.findIndex(card => card.getBoundingClientRect().top > top);
    setActive(links[next < 0 ? cards.length - 1 : Math.max(0, next - 1)]);
  }

  setActive(links[0]);
  window.addEventListener('scroll', () => {
    if (!section.hidden && !frame) frame = requestAnimationFrame(updateActive);
  }, {passive: true});

  indexToggle.addEventListener('click', () => {
    const expanded = indexToggle.getAttribute('aria-expanded') === 'true';
    indexToggle.setAttribute('aria-expanded', String(!expanded));
  });

  function showResume(target) {
    resume.href = target;
    resume.hidden = false;
  }

  const saved = readPreference('localStorage', 'tseretelevo-reading-place');
  if (saved?.startsWith('#glavi/')) {
    const [, key, anchor] = saved.split('/');
    if (findStoryLocation(hashContext(key), anchor)) showResume(saved);
  }

  function openPanel(title, date, content, trigger, anchor) {
    opener = trigger;
    detailTitle.textContent = title;
    detailDate.textContent = date;
    detailDate.hidden = !date;
    detailContent.innerHTML = content;
    if (!dialog.open) dialog.showModal();
    closeButton.focus({preventScroll: true});
    detailContent.scrollTop = 0;
    const passage = anchor && document.getElementById(anchor);
    if (passage && detailContent.contains(passage)) {
      detailContent.scrollTop = passage.getBoundingClientRect().top - detailContent.getBoundingClientRect().top - 16;
    }
  }

  function openPart(part, anchor, trigger) {
    const target = '#glavi/' + encodeURIComponent(part.key) + (anchor ? '/' + anchor : '');
    writePreference('localStorage', 'tseretelevo-reading-place', target);
    resume.href = target;
    openPanel(part.title, part.date, storyMarkup(part), trigger, anchor);
  }

  function visit(key, moveFocus) {
    indexToggle.setAttribute('aria-expanded', 'false');
    const card = cardsByKey.get(key);
    if (!card) return false;
    if (moveFocus) card.querySelector('h2').focus({preventScroll: true});
    card.scrollIntoView({block: 'start'});
    setActive(links[cards.indexOf(card)]);
    return true;
  }

  function showStory({part, anchor}, moveFocus) {
    visit(part.key, moveFocus);
    openPart(part, anchor, cardsByKey.get(part.key).querySelector('button'));
  }

  function showTheme(theme) {
    const content = theme.sections.map(([key, number]) => {
      const chapter = chaptersById.get(eventsByKey.get(key).chapter);
      const [title, ...paragraphs] = chapter.sections[number - 1];
      return `<section class="story-passage"><h3>${title}</h3>
        ${paragraphs.map(paragraph => `<p>${emphasizeReading(paragraph)}</p>`).join('')}
      </section>`;
    }).join('');
    openPanel(theme.title, '', content, $('#history-title'));
  }

  timeline.addEventListener('click', event => {
    const button = event.target.closest('[data-history-part]');
    if (!button) return;
    const key = button.dataset.historyPart;
    openPart(storyPartsByKey.get(key), historyPreviews[key].anchor, button);
  });

  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const {left, right, top, bottom} = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
  });

  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    if (!section.hidden && opener?.isConnected && (document.activeElement === document.body || section.contains(document.activeElement))) {
      opener.focus({preventScroll: true});
    }
    opener = undefined;
    detailContent.replaceChildren();
    updateActive();
  });

  return {
    visit, showStory, showTheme, updateActive,
    revealResume() { if (resume.hasAttribute('href')) resume.hidden = false; },
    close() { if (dialog.open) dialog.close(); }
  };
}
