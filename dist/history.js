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
    entries: [
      ['Завръщането на Илия', 'Според местното предание Илия от Койчевия род се връща край изгорелия си бащин дом и нарича селището Думанлий.'],
      ['Ориз край Пясъчник', 'По бреговете на реката отглеждали ориз, който дълги години изкупувал Гюмюш Гердан от Пловдивския край.']
    ],
    label: 'Преданията за заселването'
  },
  '1865–1867': {
    summary: 'Жителите на Думанлий събират средства за първата си църква. През 1869 г. около двайсет деца започват да учат в една стая в двора на Илия Койчев.',
    entries: [
      ['Първият свещеник', 'Поп Димитър Койчев служи в първата църква. Местните сведения свързват службата му с богослужението на български език.'],
      ['Училище в църковния двор', 'По-късно Стоян Койчев Златанов урежда училището да получи сграда в двора на църквата. Децата пишат с калем върху плочи.']
    ],
    label: 'Как започва училището',
    anchor: 'parvoto-uchilishte',
    quote: 'parvoto-uchilishte'
  },
  '1876': {
    summary: 'В Думанлий се създава революционен комитет. Жители на селото пренасят писма, събират средства и търсят съмишленици.',
    entries: [
      ['Куриерите на комитета', 'Според запазен семеен спомен даскал Стоян Златанов пренася писмо на Левски до свещеника в Голям Чардак.'],
      ['След потушаването', 'Домът на Георги Петков е изгорен, а той е отведен в пловдивския затвор „Таш капия“, където остава до Освобождението.']
    ],
    label: 'Подготовката в Думанлий',
    anchor: 'podgotovkata-1876'
  },
  '1882': {
    summary: 'През 1882 г. майстори от Янина завършват новия храм. В него пренасят иконите, създадени от Стефан Андонов за първата църква.',
    entries: [
      ['Дарения от няколко селища', 'За строежа помагат както жители на Думанлий, така и дарители от Пещера и Пловдив.'],
      ['Стенописите от 1892 г.', 'Имената на художниците остават неизвестни. При откриването службата поема Петко Иванов от Думанлий.']
    ],
    label: 'Стенописите и старите икони',
    anchor: 'stenopisite',
    image: ['church', 'Църквата „Свети Димитрий“ днес', 1800, 1201]
  },
  '1893': {
    summary: 'Край Пясъчник работят воденици, а в селото се развиват занаяти. Войните прекъсват този ритъм и оставят следи в местната памет.',
    entries: [
      ['Воденици и кирени', 'Край реката има мелници и работилници за тухли и керемиди, наричани кирени.'],
      ['Писма до фронта', 'Учителката Недялка Кацарова си спомня как жени от селото я молели да пише до синовете и съпрузите им по време на войните.']
    ],
    label: 'За водениците по Пясъчник',
    anchor: 'vodenitsite'
  },
  '1919': {
    summary: 'На 27 септември 1927 г. местни учители и жители основават читалище „Пробуда“. След земетресението през 1928 г. селото се заема да построи училище.',
    entries: [
      ['Книги в наета стая', 'Читалище „Пробуда“ пази първите си книги в стая у Георги Челебийски. Част от парите, събрани при коледуване, отиват за библиотеката.'],
      ['Ново училище през 1929 г.', 'След като земетресението прави старото училище негодно, новата сграда е открита на 21 октомври 1929 г.']
    ],
    label: 'Читалнята и първите представления',
    anchor: 'chitalnyata'
  },
  '1930': {
    summary: 'През 1934 г. Думанлий приема името на княз Алексей Церетелев. В края на десетилетието селото вече има здравен дом.',
    entries: [
      ['Вече и прогимназия', 'Пети клас се открива през учебната 1931/32 г., шести през следващата година, а седми през 1935/36 г.'],
      ['Здравният дом отваря през 1939 г.', 'Работата поема д-р Сибила Радева. В новата сграда е предвидено място за родилно отделение.']
    ],
    label: 'Как Думанлий става Церетелево',
    anchor: 'imeto'
  },
  '1941–1944': {
    summary: 'Някои жители се присъединяват към партизански отряди, а други им помагат с храна, дрехи и подслон.',
    entries: [
      ['Хората в отрядите', 'Петър Стоянов, познат като Карата, ръководи отряда „Георги Бенковски“. През 1943 г. към четите се присъединява и Стоян Иванов Танчев.'],
      ['Имената на загиналите', 'Паметните плочи в центъра пазят имената на местни жители, загинали в съпротивата и на фронта.']
    ],
    label: 'Участниците и техните помагачи'
  },
  '1945': {
    summary: 'През октомври 1945 г. жители на Церетелево решават да създадат земеделско стопанство. През следващите години се променят работата в селото и достъпът до здравни грижи.',
    entries: [
      ['Първият трактор', 'През есента на 1946 г. стопанството оре с първия си трактор, докаран от Варна с помощта на Апостол Мишляшки.'],
      ['Родилният дом и стационарът', 'Родилният дом отваря през 1948 г. Две години по-късно в къщата на Стоян Генов откриват стационар с осем легла.']
    ],
    label: 'Началото на земеделското стопанство',
    anchor: 'uchreditelite'
  },
  '1956': {
    summary: 'През 1956 г. започва строежът на читалищния дом. Две години по-късно читалището вече има собствен салон. Приходите от първата постановка отиват за магнетофон.',
    entries: [
      ['Осми клас и работилница', 'През 1960 г. училището открива осми клас. За практическите занятия получава дървообработващи и шевни машини.'],
      ['Сто години от първия урок', 'През април 1969 г. ученици, учители и възпитаници отбелязват юбилея. За него са изготвени десет фотоалбума.']
    ],
    label: 'Първото представление в новия салон',
    anchor: 'mechi-san',
    image: ['chitalishte', 'Читалището в Церетелево днес', 1800, 1200]
  },
  '1970': {
    summary: 'Стопанството продължава да се развива, а през 1986 г. е направена първата копка на паметника.',
    entries: [
      ['Храмът става паметник на културата', 'През 1975 г. „Свети Димитрий“ е обявен за художествен паметник на културата.'],
      ['Над 5000 книги', 'Към 1982 г. библиотеката има над 5000 тома, а салонът приема училищни тържества, гостуващи концерти и прожекции.']
    ],
    label: 'Историята на паметника',
    anchor: 'pametnikat'
  },
  '1988': {
    summary: 'Пътят от Неделево пресича Пясъчник и води към стария мегдан. В разказа на Божил Тодоров около парка се срещат всекидневието и спомените на селото.',
    entries: [
      ['От железния мост до парка', 'През 1988 г. пътят минава край тютюносушилнята и мандрата, пресича Пясъчник и води към центъра. На мястото на стария мегдан вече има парк.'],
      ['Около 800 жители', 'Много млади хора намират работа в Пловдив и се преселват там. С по-малко деца и младежи оредяват коледуването и лазаруването.']
    ],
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
  const eventsByKey = new Map(events.map(event => [event.key, event]));
  const chaptersById = new Map(chapters.map(chapter => [chapter.id, chapter]));
  let opener;
  let activeLink;
  let selectedAtY;
  let frame = 0;

  list.innerHTML = villageStory.map(part => `<li><a href="${historyCardHref(part)}">
    <span>${part.date}</span><strong>${part.title}</strong>
  </a></li>`).join('');

  timeline.innerHTML = villageStory.map(part => {
    const {summary, entries, label, quote, image} = historyPreviews[part.key];
    const quotation = part.passages.find(passage => passage.id === quote)?.quote;
    return `<li class="history-event" id="${historyCardId(part)}">
      <article class="history-card${image ? ' history-card-with-photo' : ''}">
        <div class="history-card-copy">
          <p class="history-date">${part.date}</p>
          <h2 tabindex="-1">${part.title}</h2>
          <p class="history-card-summary">${summary}</p>
          ${quotation ? `<blockquote><p>„${quotation[0]}“</p><footer>${quotation[1]} · спомен за първото училище</footer></blockquote>` : ''}
        </div>
        ${image ? `<figure class="history-card-photo">
          <img src="assets/${image[0]}.webp" width="${image[2]}" height="${image[3]}" alt="${image[1]}" loading="lazy" decoding="async">
          <figcaption>${image[1]}</figcaption>
        </figure>` : ''}
        <div class="history-card-details">
          <ul class="history-card-entries">
            ${entries.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join('')}
          </ul>
          <button type="button" class="history-read-more" data-history-part="${part.key}" aria-haspopup="dialog">
            ${label} <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
    </li>`;
  }).join('');

  const links = [...list.querySelectorAll('a')];
  const cards = [...timeline.children];
  const destinations = new Map(villageStory.map((part, i) => [part.key, {card: cards[i], link: links[i]}]));

  function setActive(link) {
    if (activeLink === link) return;
    activeLink?.removeAttribute('aria-current');
    activeLink = link;
    activeLink.setAttribute('aria-current', 'location');
  }

  function updateActive() {
    frame = 0;
    if (section.hidden || dialog.open) return;
    // Near the end, several chapter links can land at the same scroll position.
    if (selectedAtY !== undefined && Math.abs(window.scrollY - selectedAtY) < 1) return;
    selectedAtY = undefined;
    const scroller = document.scrollingElement;
    if (window.scrollY > 0 && scroller.scrollHeight - scroller.clientHeight - window.scrollY < 2) {
      setActive(links.at(-1));
      return;
    }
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
    openPanel(part.title, part.date, storyMarkup(part), trigger, anchor);
  }

  function visit(key, moveFocus, position) {
    indexToggle.setAttribute('aria-expanded', 'false');
    const destination = destinations.get(key);
    if (!destination) {
      selectedAtY = undefined;
      return false;
    }
    const {card, link} = destination;
    if (moveFocus) card.querySelector('h2').focus({preventScroll: true});
    if (position === undefined) card.scrollIntoView({block: 'start'});
    else window.scrollTo(0, position);
    selectedAtY = window.scrollY;
    setActive(link);
    return true;
  }

  function showStory({part, anchor}, moveFocus) {
    visit(part.key, moveFocus);
    openPart(part, anchor, destinations.get(part.key).card.querySelector('button'));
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
    close() { if (dialog.open) dialog.close(); }
  };
}
