import type { Locale } from "./content-types";

export type { Locale } from "./content-types";

export const LINKS = {
  telegram: "https://t.me/yanovskay_tatsiana",
  telegramHandle: "@yanovskay_tatsiana",
  instagram: "https://www.instagram.com/yanovsckaja/",
  instagramHandle: "@yanovsckaja",
  github: "https://github.com/revei123",
  githubHandle: "revei123",
  email: "mailto:tatyanapabota@gmail.com",
  emailRaw: "tatyanapabota@gmail.com",
} as const;

export function telegramHref(text?: string) {
  if (!text) return LINKS.telegram;
  return `${LINKS.telegram}?text=${encodeURIComponent(text)}`;
}

/**
 * Service ids. `catalog` and `shop` are reserved: she has not shipped those yet.
 * To show a card later, set `visible: true` and fill the copy and a sourced price.
 * Do not invent a number — leave `priceKind: "request"` until a real price exists.
 */
export type ServiceId =
  | "landing"
  | "multipage"
  | "search-connect"
  | "telegram-bot"
  | "ai-process"
  | "cms-fill"
  | "audit"
  | "catalog"
  | "shop";

export type PriceLine = { label: string; amount: string };

export type Service = {
  id: ServiceId;
  visible: boolean;
  /**
   * Set false to keep the service in the data but out of the price cards.
   * Filling stays as a line under the price table, so a $1 task does not sit next to development.
   */
  inPriceList?: boolean;
  priceKind: "from" | "request";
  /** Where the figure came from. Not shown on the page. */
  source: string;
  price: Record<Locale, string>;
  lines?: Record<Locale, PriceLine[]>;
  ru: { title: string; summary: string; includes: string[] };
  en: { title: string; summary: string; includes: string[] };
};

const OWNER_USD =
  "Цены назвала владелица 17.11.2026 в долларах. Курс НБРБ на эту дату: 1 USD = 2,9977 BYN. В рублях на сайте больше не показываем.";

export const SERVICES: Service[] = [
  {
    id: "landing",
    visible: true,
    priceKind: "from",
    source: OWNER_USD + " Сайт-визитка или лендинг — от $85.",
    price: { ru: "от $85", en: "from $85" },
    ru: {
      title: "Сайт-визитка или лендинг",
      summary:
        "Одна страница или короткий сайт: что вы делаете, для кого и как оставить заявку.",
      includes: [
        "Адаптивная вёрстка на чистом коде, без конструктора",
        "Форма заявки в Telegram или на почту",
        "Сайт готов к поиску: заголовки, карта сайта и разметка для Google и Яндекса",
        "Подключу поиск на ваших аккаунтах, права остаются у вас",
        "Передача файлов после запуска",
      ],
    },
    en: {
      title: "Business-card site or landing page",
      summary:
        "One page or a short site: what you do, who it is for, and how to leave a request.",
      includes: [
        "Responsive layout in clean code, not a website builder",
        "A request form that opens Telegram or email",
        "The site is ready for search: titles, a sitemap, and markup for Google and Yandex",
        "I'll connect search on your accounts; you keep the rights",
        "Files handed over after launch",
      ],
    },
  },
  {
    id: "multipage",
    visible: true,
    priceKind: "from",
    source: OWNER_USD + " Многостраничный сайт — от $200, третий язык отдельно.",
    price: { ru: "от $200", en: "from $200" },
    ru: {
      title: "Многостраничный сайт",
      summary: "Несколько страниц: структура, тексты по вашим данным и мобильная версия.",
      includes: [
        "Страницы под задачу и мобильная версия",
        "Форма заявки",
        "Третий язык считается отдельно",
      ],
    },
    en: {
      title: "Multi-page site",
      summary: "Several pages: a structure, copy from your materials, and a mobile version.",
      includes: [
        "Pages for the task and a mobile version",
        "A request form",
        "A third language is priced separately",
      ],
    },
  },
  {
    id: "search-connect",
    visible: true,
    priceKind: "from",
    source:
      "Татьяна назвала 50 BYN при заказе вместе с сайтом 26.11.2026. Официальный курс НБРБ на 26.11.2026: 1 USD = 3,0065 BYN (https://api.nbrb.by/exrates/rates/USD?parammode=2). 50 / 3,0065 ≈ 16,63, на сайте округлено до $17 в формате «от $17».",
    price: { ru: "от $17", en: "from $17" },
    ru: {
      title: "Подключение к Google и Яндексу",
      summary:
        "Дополнительная опция вместе с сайтом. На ваших аккаунтах подключу Google, Яндекс и Bing, отправлю карту сайта и заявлю индексацию. Если есть офис — помогу с Яндекс Бизнесом и 2ГИС.",
      includes: [
        "Google Search Console и Яндекс Вебмастер",
        "Bing и отправка карты сайта",
        "Запрос индексации",
        "При необходимости — Яндекс Бизнес и 2ГИС",
      ],
    },
    en: {
      title: "Google and Yandex setup",
      summary:
        "An add-on when you order a site. I connect Google, Yandex, and Bing on your accounts, submit the sitemap, and request indexing. If you have an office, I can also help with Yandex Business and 2GIS.",
      includes: [
        "Google Search Console and Yandex Webmaster",
        "Bing and sitemap submission",
        "An indexing request",
        "Yandex Business and 2GIS if you need them",
      ],
    },
  },
  {
    id: "telegram-bot",
    visible: true,
    priceKind: "from",
    source: OWNER_USD + " Простой Telegram-бот — от $40. Сложнее — по объёму.",
    price: { ru: "от $40", en: "from $40" },
    ru: {
      title: "Простой Telegram-бот",
      summary: "Бот с меню и заявкой. Если сценарий сложнее этого списка, считаю по объёму.",
      includes: [
        "Меню",
        "Ответы на частые вопросы",
        "Сбор заявки",
        "Уведомление вам в Telegram",
        "Код на Python или Node.js, сервер оплачивается отдельно",
      ],
    },
    en: {
      title: "Simple Telegram bot",
      summary: "A bot with a menu and a request. Anything beyond this list is priced by the scope.",
      includes: [
        "A menu",
        "Answers to common questions",
        "Collecting a request",
        "A notification to you in Telegram",
        "The bot is Python or Node.js. The server is paid separately",
      ],
    },
  },
  {
    id: "cms-fill",
    visible: true,
    inPriceList: false,
    priceKind: "from",
    source:
      OWNER_USD +
      " Наполнение: карточка товара из готовых данных от $1, с описанием и обработкой фото от $2, страница от $15.",
    price: { ru: "от $1", en: "from $1" },
    lines: {
      ru: [
        { label: "Карточка товара из готовых данных", amount: "от $1" },
        { label: "С описанием и обработкой фото", amount: "от $2" },
        { label: "Страница", amount: "от $15" },
      ],
      en: [
        { label: "Product card from ready data", amount: "from $1" },
        { label: "With a description and photo processing", amount: "from $2" },
        { label: "A page", amount: "from $15" },
      ],
    },
    ru: {
      title: "Наполнение WordPress и 1C-Битрикс",
      summary: "Наполняю уже существующий сайт. Новый сайт при этом не собираю.",
      includes: [
        "Карточка товара из готовых данных",
        "Карточка с описанием и обработкой фото",
        "Отдельная страница",
      ],
    },
    en: {
      title: "Filling a WordPress or 1C-Bitrix site",
      summary: "I fill a site you already have. This is not a new site build.",
      includes: [
        "A product card from data you already have",
        "A card with a description and processed photos",
        "A separate page",
      ],
    },
  },
  {
    id: "ai-process",
    visible: true,
    priceKind: "from",
    source:
      "Цены и ориентиры в рублях и белорусских рублях названы владелицей в презентации «Внедрение ИИ для бизнеса» (декабрь 2026): разбор бесплатно, пилот от $350 (~32 000 ₽ / 1 150 BYN), с 1С или CRM $450–$600 (~40 000–55 000 ₽), сопровождение от $70/мес (~6 500 ₽ / 230 BYN), токены API $15–50/мес на аккаунте клиента.",
    price: { ru: "от $350", en: "from $350" },
    lines: {
      ru: [
        { label: "Разбор одного процесса, 15–20 минут", amount: "бесплатно" },
        { label: "Пилот на одном процессе, 1–2 недели", amount: "от $350 (~32 000 ₽ / 1 150 BYN)" },
        { label: "Пилот с интеграцией 1С или CRM", amount: "$450–$600 (~40 000–55 000 ₽)" },
        { label: "Сопровождение, по желанию", amount: "от $70/мес (~6 500 ₽ / 230 BYN)" },
        { label: "Токены API на вашем аккаунте", amount: "$15–50/мес" },
      ],
      en: [
        { label: "Review of one process, 15–20 minutes", amount: "free" },
        { label: "Pilot on one process, 1–2 weeks", amount: "from $350 (~32,000 RUB / 1,150 BYN)" },
        { label: "Pilot with a 1C or CRM integration", amount: "$450–$600 (~40,000–55,000 RUB)" },
        { label: "Support, if you want it", amount: "from $70/month (~6,500 RUB / 230 BYN)" },
        { label: "API tokens on your account", amount: "$15–50/month" },
      ],
    },
    ru: {
      title: "Системное внедрение ИИ для малого и среднего бизнеса",
      summary:
        "Один рабочий процесс за 1–2 недели, для бизнеса в Беларуси и России. Данные беру из 1С, CRM, Google Таблиц, API Wildberries и Ozon или Telegram. Письма, КП и ответы уходят только после вашего подтверждения.",
      includes: [
        "Один процесс, а не всё сразу",
        "Связка с вашими данными",
        "Проверка человеком перед отправкой",
        "Бесплатный разбор 15–20 минут",
      ],
    },
    en: {
      title: "Practical AI for a small or medium business",
      summary:
        "One working process in 1–2 weeks, for a business in Belarus or Russia. The data comes from 1C, a CRM, Google Sheets, the Wildberries or Ozon API, or Telegram. Letters, proposals, and replies go out only after you confirm them.",
      includes: [
        "One process, not everything at once",
        "Tied to your own data",
        "A person checks before anything is sent",
        "A free 15–20 minute review",
      ],
    },
  },
  {
    id: "audit",
    visible: true,
    priceKind: "from",
    source: OWNER_USD + " Аудит небольшого сайта — от $50: техническая часть, базовое SEO, удобство, отчёт.",
    price: { ru: "от $50", en: "from $50" },
    ru: {
      title: "Аудит небольшого сайта",
      summary: "Смотрю небольшой сайт и присылаю отчёт, без обещания места в поиске.",
      includes: [
        "Техническая часть",
        "Базовое SEO",
        "Удобство",
        "Письменный отчёт",
      ],
    },
    en: {
      title: "Audit of a small site",
      summary: "I look at a small site and send a report. This is not a promise of a search ranking.",
      includes: ["The technical side", "Basic SEO", "Ease of use", "A written report"],
    },
  },
  {
    id: "catalog",
    visible: false,
    priceKind: "request",
    source:
      "Услугу каталога пока не оказывала. Карточка скрыта, чтобы её можно было включить позже без новой вёрстки.",
    price: { ru: "", en: "" },
    ru: { title: "", summary: "", includes: [] },
    en: { title: "", summary: "", includes: [] },
  },
  {
    id: "shop",
    visible: false,
    priceKind: "request",
    source:
      "Интернет-магазины пока не делала. Карточка скрыта, чтобы её можно было включить позже без новой вёрстки.",
    price: { ru: "", en: "" },
    ru: { title: "", summary: "", includes: [] },
    en: { title: "", summary: "", includes: [] },
  },
];

export function visibleServices() {
  return SERVICES.filter((service) => service.visible && service.ru.title);
}

export const content = {
  ru: {
    meta: {
      title: "Татьяна Яновская — сайты и Telegram-боты для малого бизнеса",
      description:
        "Лендинги и сайты-визитки на чистом коде, Telegram-боты, наполнение WordPress и 1C-Битрикс, аудит сайта. Для малого бизнеса, удалённо, общение в переписке.",
    },
    nav: {
      services: "Услуги",
      works: "Работы",
      process: "Как работаю",
      prices: "Цены",
      faq: "Вопросы",
      contact: "Контакты",
      cta: "Обсудить проект",
      menu: "Меню",
      close: "Закрыть меню",
      skip: "К содержанию",
    },
    hero: {
      name: "Татьяна Яновская",
      title: "Сайты и Telegram-боты для малого бизнеса",
      lead: "Лендинги и сайты-визитки на чистом коде, без конструкторов.",
      price: "от $85",
      priceNote:
        "Это цена сайта-визитки или лендинга. Цены в долларах. Курс НБРБ на 17.11.2026:\u00a01\u00a0USD\u00a0=\u00a02,9977\u00a0BYN.",
      ctaTelegram: "Обсудить проект",
      ctaForm: "Оставить заявку",
      screenReview: "Бесплатный разбор первого экрана",
      screenReviewText: "Здравствуйте! Хочу бесплатный разбор первого экрана.",
      asideTitle: "С чего начать",
      aside: [
        "Напишите в переписке, что нужно.",
        "Я задам вопросы и пришлю смету до старта.",
        "После предоплаты показываю работу по этапам.",
      ],
    },
    services: {
      eyebrow: "Услуги",
      title: "Что я могу сделать",
      lead: "Беру сайт, бота, наполнение готового сайта и внедрение ИИ в один рабочий процесс.",
      includes: "Что входит",
      presentation: "Открыть презентацию (PDF)",
      presentationHref: "/presentations/vnedrenie-ii-dlya-biznesa.pdf",
    },
    prices: {
      eyebrow: "Цены",
      title: "Сколько стоит",
      lead: "Сумму фиксирую в смете до начала работы. Цены в долларах. Курс НБРБ на 17.11.2026:\u00a01\u00a0USD\u00a0=\u00a02,9977\u00a0BYN.",
      service: "Услуга",
      price: "Цена",
      fillNote: "Наполнение контентом и правки — по объёму.",
      aiNote:
        "Для внедрения ИИ рубли и белорусские рубли — ориентир из презентации. Счёт в долларах. Токены API оплачиваются напрямую на вашем аккаунте.",
    },
    aiOffer: {
      scenariosTitle: "Три типовых сценария",
      scenarios: [
        {
          title: "Селлеры WB и Ozon",
          text: "Автовыгрузка отчётов, сводка прибыли по артикулам, сверка поставок, уведомления по остаткам и убыткам.",
        },
        {
          title: "Перевозчики и логистика",
          text: "Контроль ставок и заявок, проверка документов и актов, уведомления в Telegram.",
        },
        {
          title: "Локальный бизнес и услуги",
          text: "Разбор входящих заявок, черновики КП, контроль остатков, сроков и задач.",
        },
      ],
      safetyTitle: "Что остаётся под вашим контролем",
      safety: [
        {
          title: "Без ваших паролей",
          text: "Доступ по API-токенам. Где запись не нужна, права только на чтение.",
        },
        {
          title: "Без самовольных отправок",
          text: "Письмо, КП или ответ клиенту уходит только после вашего подтверждения.",
        },
        {
          title: "Счёт за токены — ваш",
          text: "API оплачивается напрямую на вашем аккаунте, обычно $15–50 в месяц, без наценки с моей стороны.",
        },
        {
          title: "Персональные данные",
          text: "Работаю с ними аккуратно. Если нужно, обезличиваю данные или оставляю их в локальном контуре.",
        },
      ],
      questions: [
        {
          q: "С чего начать?",
          a: "Напишите в Telegram слово «Разбор». За 15–20 минут разберём один процесс и посчитаем, окупится ли он.",
        },
        {
          q: "Нужно ли отдавать пароль от кабинета?",
          a: "Нет. Для чтения хватает API-токена с правом только на чтение. Пароль я не прошу.",
        },
        {
          q: "Кто отправляет письма и КП?",
          a: "Система готовит черновик. Отправляете вы, после проверки.",
        },
      ],
      cta: "Написать «Разбор» в Telegram",
      ctaText: "Разбор",
      ctaNote: "В Telegram откроется сообщение со словом «Разбор». Instagram: @yanovsckaja.",
    },
    works: {
      eyebrow: "Работы",
      title: "Работы",
      lead: "Сначала клиентские проекты и собственный продукт. Дальше демо-решения, которые можно открыть, и автоматизация.",
      filtersLabel: "Категории работ",
      filters: {
        all: "Все",
        client: "Клиентские",
        demo: "Демо-решения",
        automation: "Боты и автоматизация",
      },
      badges: {
        client: "Клиентский проект",
        own: "Собственный проект",
        demo: "Демо-решение",
        automation: "Бот / Автоматизация",
      },
      task: "Задача",
      solution: "Решение",
      result: "Результат",
      check: "Что проверить",
      openSite: "Открыть сайт",
      openCase: "Кейс",
      shown: "Показано работ: {count}",
    },
    why: {
      eyebrow: "Почему со мной",
      title: "Как устроена работа",
      items: [
        {
          title: "Чистый код",
          text: "Сайты собираю кодом, без конструктора: страницу можно править, и она не привязана к чужой платформе.",
        },
        {
          title: "Быстрая загрузка",
          text: "Слежу за весом страниц и картинок, чтобы сайт открывался на телефоне без долгого ожидания.",
        },
        {
          title: "Адаптивность",
          text: "Смотрю макет на телефоне и на широком экране, а не только на своём мониторе.",
        },
        {
          title: "Переписка",
          text: "Задачу, правки и сдачу ведём сообщениями. Созвоны не нужны.",
        },
        {
          title: "Удалённо",
          text: "Работаю удалённо с заказчиками из Беларуси и России. Город, в котором вы находитесь, на работу не влияет.",
        },
      ],
    },
    qc: {
      title: "Как я проверяю работу перед сдачей",
      items: [
        {
          title: "Телефон от 360px",
          text: "Смотрю вёрстку с ширины 360px: текст на месте, кнопки нажимаются, блоки не наезжают друг на друга.",
        },
        {
          title: "Форма",
          text: "Проверяю, что тестовая заявка доходит туда, куда договорились: в Telegram или на почту.",
        },
        {
          title: "Загрузка",
          text: "Открываю страницу на телефоне и ужимаю тяжёлые картинки, если она долго грузится.",
        },
        {
          title: "Поиск",
          text: "На месте карта сайта, robots.txt, заголовок и описание. Google Search Console и Яндекс.Вебмастер подключаю на ваших аккаунтах, когда это входит в задачу.",
        },
      ],
    },
    process: {
      eyebrow: "Как работаю",
      title: "От сообщения до запуска",
      lead: "Без фиксированного процента предоплаты и без обещанного числа правок: и то и другое зависит от задачи и пишется в смете.",
      steps: [
        { title: "Заявка в переписке", text: "Вы пишете, что нужно. Я отвечаю в Telegram или на почту." },
        { title: "ТЗ и смета", text: "Собираю задачу в короткий текст и называю стоимость и срок до старта." },
        { title: "Предоплата", text: "Работа начинается после предоплаты. Размер предоплаты указываю в смете." },
        { title: "Этапы с показом", text: "Показываю промежуточный результат, чтобы было видно, куда идёт работа." },
        { title: "Правки", text: "Правки в рамках согласованной задачи входят в работу. Новый объём оцениваю отдельно." },
        { title: "Запуск и доступы", text: "Публикую сайт или передаю бота и отдаю доступы вам." },
      ],
    },
    faq: {
      eyebrow: "Вопросы",
      title: "Коротко о сроках, оплате и правках",
      items: [
        {
          q: "Какие сроки?",
          a: "Срок называю в смете, когда задача уже понятна. Одностраничный сайт и бот занимают разное время, поэтому до разбора задачи срок не называю. Пилот внедрения ИИ на одном процессе занимает 1–2 недели.",
        },
        {
          q: "Как устроена оплата?",
          a: "Работа начинается после предоплаты. Остальное — по этапам, как договоримся в переписке. Сумму и порядок фиксирую в смете до старта.",
        },
        {
          q: "Что с хостингом и доменом?",
          a: "Домен и хостинг остаются у вас. Если их ещё нет, подскажу, что обычно выбирают под такую задачу, подключу сайт и передам доступы.",
        },
        {
          q: "Как проходят правки?",
          a: "Правки в рамках согласованного задания входят в работу. Если задача меняется и появляется новый объём, оцениваю его отдельно и согласовываю, прежде чем браться.",
        },
        {
          q: "Сколько стоит внедрение ИИ?",
          a: "Разбор одного процесса за 15–20 минут бесплатный. Пилот на одном процессе стоит от $350, с интеграцией 1С или CRM — $450–$600. Сопровождение, если оно нужно, от $70 в месяц. Токены API оплачиваются на вашем аккаунте.",
        },
        {
          q: "На чём пишутся Telegram-боты?",
          a: "Бот пишется на Python или Node.js: свой код или доработка open-source. Сервер, на котором работает бот, оплачивается отдельно. Простой бот с меню и заявкой стоит от $40.",
        },
      ],
    },
    reviews: {
      eyebrow: "Отзывы",
      title: "Что писали заказчики",
      openCase: "Смотреть работу",
      items: [
        {
          text: "Татьяна разработала для нас сайт под ключ. Количество заявок через форму выросло на 30% уже в первый месяц. Работает четко, без лишней суеты, все объясняет.",
          author: "Алексей М.",
          role: "Владелец компании по бурению скважин",
          workSlug: "akvaglubina",
        },
        {
          text: "Заказывали Telegram-бота для первичного скрининга кандидатов. Интеграция с LangChain работает отлично, бот понимает суть резюме. Сэкономили десятки часов времени рекрутеров.",
          author: "Дмитрий К.",
          role: "Руководитель отдела кадров",
          workSlug: "",
        },
        {
          text: "Нужна была автоматизация рутинных задач в 3ds Max. Татьяна написала скрипты, которые теперь сами подготавливают сцены к рендеру. Профессиональный подход, код чистый.",
          author: "Елена В.",
          role: "Арт-директор 3D-визуализации",
          workSlug: "3dsmax-camera-animator",
        },
        {
          text: "Нужен был каталог оборудования с категориями, фильтрами и понятными карточками позиций. Татьяна собрала всё под ключ: удобно менеджерам и клиентам, заявки стали приходить быстрее. Без лишней воды, в срок.",
          author: "Игорь С.",
          role: "Руководитель отдела продаж",
          workSlug: "",
        },
      ],
    },
    contact: {
      eyebrow: "Контакты",
      title: "Давайте обсудим",
      lead: "Отвечаю в переписке, обычно в течение 30 минут.",
      telegram: "Telegram",
      instagram: "Instagram",
      github: "GitHub",
      email: "Почта",
      quick: "Короткий запрос",
      quickItems: [
        {
          label: "Бесплатный разбор первого экрана",
          text: "Здравствуйте! Хочу бесплатный разбор первого экрана.",
        },
        {
          label: "Нужен лендинг",
          text: "Здравствуйте! Нужен лендинг или сайт-визитка для малого бизнеса.",
        },
        {
          label: "Нужен бот",
          text: "Здравствуйте! Нужен Telegram-бот для малого бизнеса.",
        },
        {
          label: "Нужен аудит",
          text: "Здравствуйте! Нужен аудит сайта.",
        },
        {
          label: "Разбор процесса с ИИ",
          text: "Разбор",
        },
      ],
      need: "Что нужно",
      budget: "Бюджет",
      example: "Ссылка на пример",
      needPlaceholder: "Например: лендинг для мастерской",
      budgetPlaceholder: "Если уже есть ориентир",
      examplePlaceholder: "Сайт, который нравится",
      submitTelegram: "Открыть в Telegram",
      submitEmail: "Открыть письмо",
      needError: "Напишите, что нужно — без этого заявка пустая.",
      greeting: "Здравствуйте! Хочу обсудить задачу.",
      mailSubject: "Заявка с сайта",
      formNote: "Форма ничего не отправляет на сервер: откроется Telegram или почта с уже заполненным текстом.",
    },
    footer: {
      note: "Сайты и Telegram-боты для малого бизнеса. Общение в переписке, удалённо.",
      copyright: "© 2026 Татьяна Яновская",
    },
    notFound: {
      title: "Такой страницы нет",
      text: "Ссылка могла устареть. Вернитесь на главную или напишите в Telegram.",
      home: "На главную",
      write: "Обсудить проект",
    },
    caseStudy: {
      back: "Все работы",
      built: "Что сделано",
      stack: "Как собрано",
      ctaTitle: "Нужно похожее решение",
      ctaText: "Напишите задачу в Telegram. Смету и срок пришлю до старта.",
      ctaButton: "Обсудить в Telegram",
    },
    blog: {
      title: "Блог",
      subtitle: "Заметки из практики AI и Telegram-ботов",
      read: "Читать",
      close: "Закрыть",
      items: [
        {
          id: "apify-langchain",
          title:
            "Как я автоматизировала сбор данных для Telegram-бота с помощью Apify и LangChain",
          excerpt:
            "Пайплайн: Apify → LangChain → БД. Точность структурирования 95%.",
          body: "Одна из частых задач при разработке интеллектуальных ботов — получение актуальных данных. Я построила пайплайн: 1) Apify Actor собирает сырые данные, обходя защиты. 2) LangChain очищает их и структурирует в JSON с помощью LLM. 3) Данные сохраняются в БД для мгновенного поиска ботом. Результат: точность структурирования 95%, отсутствие мусорных ответов.",
        },
        {
          id: "bot-mistakes",
          title: "5 ошибок при разработке Telegram-ботов, которые убивают конверсию",
          excerpt:
            "Онбординг, ошибки, эскалация к менеджеру, индикатор печати и аналитика.",
          body: "1. Отсутствие онбординга (сразу вываливать меню). 2. Игнорирование обработки ошибок (бот молчит при неверном вводе). 3. Отсутствие «человеческого» выхода (нет кнопки «позвать менеджера»). 4. Медленные ответы без индикатора «печатает...». 5. Отсутствие аналитики действий пользователя. Решение этих проблем резко повышает удержание пользователей.",
        },
      ],
    },
  },
  en: {
    meta: {
      title: "Tatsiana Yanovskaya — websites and Telegram bots for small businesses",
      description:
        "Landing pages and business-card sites in clean code, Telegram bots, filling WordPress and 1C-Bitrix sites, and a website audit. For small businesses, remote, in writing.",
    },
    nav: {
      services: "Services",
      works: "Work",
      process: "How I work",
      prices: "Prices",
      faq: "Questions",
      contact: "Contact",
      cta: "Discuss a project",
      menu: "Menu",
      close: "Close menu",
      skip: "Skip to content",
    },
    hero: {
      name: "Tatsiana Yanovskaya",
      title: "Websites and Telegram bots for small businesses",
      lead: "Landing pages and business-card sites in clean code, without website builders.",
      price: "from $85",
      priceNote:
        "a business-card site or a landing page. Prices are in US dollars. NBRB rate on 17 November 2026:\u00a01\u00a0USD\u00a0=\u00a02.9977\u00a0BYN.",
      ctaTelegram: "Discuss a project",
      ctaForm: "Leave a request",
      screenReview: "Free review of the first screen",
      screenReviewText: "Hello! I would like a free review of the first screen.",
      asideTitle: "Where to start",
      aside: [
        "Write what you need.",
        "I ask a few questions and send an estimate before any work starts.",
        "After the prepayment I show the work in stages.",
      ],
    },
    services: {
      eyebrow: "Services",
      title: "What I can do",
      lead: "I take a site, a bot, filling a site you already have, and AI for one working process.",
      includes: "Included",
      presentation: "Open the presentation (PDF)",
      presentationHref: "/presentations/vnedrenie-ii-dlya-biznesa.pdf",
    },
    prices: {
      eyebrow: "Prices",
      title: "What it costs",
      lead: "The sum is fixed in the estimate before work starts. Prices are in US dollars. NBRB rate on 17 November 2026:\u00a01\u00a0USD\u00a0=\u00a02.9977\u00a0BYN.",
      service: "Service",
      price: "Price",
      fillNote: "Content filling and edits are priced by the amount of work.",
      aiNote:
        "For the AI work, the ruble and Belarusian ruble figures are a guide from the presentation. The invoice is in US dollars. API tokens are paid directly on your account.",
    },
    aiOffer: {
      scenariosTitle: "Three typical cases",
      scenarios: [
        {
          title: "Wildberries and Ozon sellers",
          text: "Automatic report export, profit by SKU, supply reconciliation, and alerts on stock and losses.",
        },
        {
          title: "Carriers and logistics",
          text: "Rates and requests, a check of documents and acts, and notifications in Telegram.",
        },
        {
          title: "Local business and services",
          text: "Incoming requests, draft proposals, and a check of stock, deadlines, and tasks.",
        },
      ],
      safetyTitle: "What stays under your control",
      safety: [
        {
          title: "No passwords from you",
          text: "Access is by API token. Where writing is not needed, the token can only read.",
        },
        {
          title: "Nothing is sent on its own",
          text: "A letter, a proposal, or a reply to a client goes out only after you confirm it.",
        },
        {
          title: "The token bill is yours",
          text: "The API is paid directly on your account, usually $15–50 a month, with no markup from me.",
        },
        {
          title: "Personal data",
          text: "I handle it carefully. If needed, I strip identifying details or keep the data in a local setup.",
        },
      ],
      questions: [
        {
          q: "Where do we start?",
          a: "Write the word «Разбор» on Telegram. In 15–20 minutes we look at one process and whether it pays for itself.",
        },
        {
          q: "Do I need to give you the account password?",
          a: "No. A read-only API token is enough for reading. I do not ask for the password.",
        },
        {
          q: "Who sends the letters and proposals?",
          a: "The system prepares a draft. You send it, after you have checked it.",
        },
      ],
      cta: "Write «Разбор» on Telegram",
      ctaText: "Разбор",
      ctaNote: "Telegram opens with the word «Разбор» already filled in. Instagram: @yanovsckaja.",
    },
    works: {
      eyebrow: "Work",
      title: "Work",
      lead: "Client projects and my own product come first. Then demo solutions you can open, and automation.",
      filtersLabel: "Work categories",
      filters: {
        all: "All",
        client: "Client work",
        demo: "Demo solutions",
        automation: "Bots and automation",
      },
      badges: {
        client: "Client project",
        own: "Own project",
        demo: "Demo solution",
        automation: "Bot / automation",
      },
      task: "Task",
      solution: "Solution",
      result: "Result",
      check: "What to try",
      openSite: "Open the site",
      openCase: "Case",
      shown: "Showing {count} projects",
    },
    why: {
      eyebrow: "Why work with me",
      title: "How the work is set up",
      items: [
        {
          title: "Clean code",
          text: "I build sites in code, not in a website builder, so a page can be edited and is not tied to someone else's platform.",
        },
        {
          title: "Fast to open",
          text: "I watch the weight of pages and images so the site opens on a phone without a long wait.",
        },
        {
          title: "Fits the screen",
          text: "I check the layout on a phone and on a wide screen, not only on my own monitor.",
        },
        {
          title: "In writing",
          text: "The task, the edits, and the handoff happen in messages. No calls.",
        },
        {
          title: "Remote",
          text: "I work remotely with clients in Belarus and Russia. The city you are in does not change the work.",
        },
      ],
    },
    qc: {
      title: "What I check before handoff",
      items: [
        {
          title: "A phone from 360px",
          text: "I look at the layout from 360px wide: the text stays in place, the buttons can be tapped, and blocks do not cover each other.",
        },
        {
          title: "The form",
          text: "I check that a test request arrives where we agreed: in Telegram or by email.",
        },
        {
          title: "Loading",
          text: "I open the page on a phone and compress heavy images if it takes too long to load.",
        },
        {
          title: "Search",
          text: "The sitemap, robots.txt, title, and description are in place. I connect Google Search Console and Yandex Webmaster on your accounts when that is part of the task.",
        },
      ],
    },
    process: {
      eyebrow: "How I work",
      title: "From a message to launch",
      lead: "No fixed prepayment percent and no promised number of revision rounds: both depend on the task and are written into the estimate.",
      steps: [
        { title: "A message", text: "You write what you need. I reply on Telegram or by email." },
        { title: "Brief and estimate", text: "I turn the task into a short text and name the cost and the time before we start." },
        { title: "Prepayment", text: "Work starts after a prepayment. The amount is in the estimate, not a default." },
        { title: "Stages you can see", text: "I show the work in progress so it is clear where it is going." },
        { title: "Edits", text: "Edits inside the agreed task are part of the work. A new scope is priced separately." },
        { title: "Launch and access", text: "I publish the site or hand over the bot, and give you access." },
      ],
    },
    faq: {
      eyebrow: "Questions",
      title: "Time, payment, and edits",
      items: [
        {
          q: "How long does it take?",
          a: "I name the time in the estimate, once the task is clear. A one-page site and a bot take different amounts of time, so I do not promise a deadline before that. An AI pilot on one process takes 1–2 weeks.",
        },
        {
          q: "How does payment work?",
          a: "Work starts after a prepayment. The rest follows the stages we agree in writing. The sum and the order are fixed in the estimate before we start.",
        },
        {
          q: "What about hosting and a domain?",
          a: "The domain and the hosting stay yours. If you do not have them yet, I can say what people usually pick for a task like yours, connect the site, and hand over access.",
        },
        {
          q: "How do edits work?",
          a: "Edits inside the agreed brief are part of the work. If the task changes and new scope appears, I price it separately and agree it before doing it.",
        },
        {
          q: "What does an AI rollout cost?",
          a: "A 15–20 minute review of one process is free. A pilot on one process starts at $350, or $450–$600 if it needs a 1C or CRM integration. Support, if you want it, starts at $70 a month. API tokens are paid on your account.",
        },
        {
          q: "What are the Telegram bots written in?",
          a: "A bot is written in Python or Node.js: original code or an open-source customization. The server the bot runs on is paid separately. A simple bot with a menu and a request starts at $40.",
        },
      ],
    },
    reviews: {
      eyebrow: "Reviews",
      title: "What clients wrote",
      openCase: "See the work",
      items: [
        {
          text: "Tatsiana built a turnkey website for us. Form inquiries grew by 30% in the first month. She works clearly, without extra fuss, and explains everything.",
          author: "Alexey M.",
          role: "Owner, well drilling company",
          workSlug: "akvaglubina",
        },
        {
          text: "We ordered a Telegram bot for candidate screening. LangChain integration works great — the bot understands resumes. Saved our recruiters dozens of hours.",
          author: "Dmitry K.",
          role: "Head of HR",
          workSlug: "",
        },
        {
          text: "We needed automation for routine 3ds Max tasks. Tatsiana wrote scripts that now prepare scenes for render by themselves. Clean code, professional approach.",
          author: "Elena V.",
          role: "Art director, 3D visualization",
          workSlug: "3dsmax-camera-animator",
        },
        {
          text: "We needed an equipment catalog with categories, filters, and clear product cards. Tatsiana delivered end to end — easy for both sales and clients, inquiries started coming in faster. On time, no fluff.",
          author: "Igor S.",
          role: "Head of Sales",
          workSlug: "",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's discuss it",
      lead: "I reply in writing, usually within 30 minutes.",
      telegram: "Telegram",
      instagram: "Instagram",
      github: "GitHub",
      email: "Email",
      quick: "A short request",
      quickItems: [
        {
          label: "Free review of the first screen",
          text: "Hello! I would like a free review of the first screen.",
        },
        {
          label: "I need a landing page",
          text: "Hello! I need a landing page or a business-card site for a small business.",
        },
        {
          label: "I need a bot",
          text: "Hello! I need a Telegram bot for a small business.",
        },
        {
          label: "I need an audit",
          text: "Hello! I need a website audit.",
        },
        {
          label: "Review one AI process",
          text: "Разбор",
        },
      ],
      need: "What you need",
      budget: "Budget",
      example: "Link to an example",
      needPlaceholder: "For example: a landing page for a workshop",
      budgetPlaceholder: "If you already have a range",
      examplePlaceholder: "A site you like",
      submitTelegram: "Open in Telegram",
      submitEmail: "Open an email",
      needError: "Write what you need — otherwise the message is empty.",
      greeting: "Hello! I would like to discuss a task.",
      mailSubject: "Request from the website",
      formNote:
        "The form does not send anything to a server: it opens Telegram or email with the text already filled in.",
    },
    footer: {
      note: "Websites and Telegram bots for small businesses. In writing, remote.",
      copyright: "© 2026 Tatsiana Yanovskaya",
    },
    notFound: {
      title: "This page is not here",
      text: "The link may be out of date. Go back to the homepage or write on Telegram.",
      home: "Back home",
      write: "Discuss a project",
    },
    caseStudy: {
      back: "All work",
      built: "What was built",
      stack: "How it is put together",
      ctaTitle: "Need something like this",
      ctaText: "Write the task on Telegram. I send the estimate and the time before any work starts.",
      ctaButton: "Discuss it on Telegram",
    },
    blog: {
      title: "Blog",
      subtitle: "Notes from AI and Telegram bot practice",
      read: "Read",
      close: "Close",
      items: [
        {
          id: "apify-langchain",
          title:
            "How I automated data collection for a Telegram bot with Apify and LangChain",
          excerpt: "Pipeline: Apify → LangChain → DB. 95% structuring accuracy.",
          body: "A common challenge when building intelligent bots is getting fresh data. I built a pipeline: 1) An Apify Actor collects raw data, bypassing protections. 2) LangChain cleans and structures it into JSON via an LLM. 3) Data is stored in a DB for instant bot search. Result: 95% structuring accuracy and no junk answers.",
        },
        {
          id: "bot-mistakes",
          title: "5 Telegram bot mistakes that kill conversion",
          excerpt: "Onboarding, errors, human handoff, typing indicators, and analytics.",
          body: "1. No onboarding (dumping a menu immediately). 2. Ignoring error handling (bot goes silent on bad input). 3. No human escape hatch (no «call a manager» button). 4. Slow replies without a typing indicator. 5. No user-action analytics. Fixing these sharply improves retention.",
        },
      ],
    },
  },
} as const;

export type Dictionary = (typeof content)[Locale];
