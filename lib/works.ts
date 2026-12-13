import type { Locale } from "./content-types";

export type WorkCategory = "client" | "own" | "demo" | "automation";

export type WorkLink = {
  href: string;
  ru: string;
  en: string;
};

type Copy = {
  title: string;
  metaTitle: string;
  task: string;
  solution: string;
  result: string;
  check: string;
  alt: string;
  built: string[];
  stack: string[];
};

export type Work = {
  slug: string;
  category: WorkCategory;
  image: string;
  /** Public site, when there is one. */
  live?: string;
  github?: string;
  /** The control a visitor should actually try. */
  highlight?: WorkLink;
  extra?: WorkLink[];
  params: Record<Locale, string>;
  ru: Copy;
  en: Copy;
};

export const WORKS: Work[] = [
  {
    slug: "akvaglubina",
    category: "client",
    image: "/works/akvaglubina.webp",
    live: "https://relaxed-granita-67400b.netlify.app/",
    params: {
      ru: "Next.js · лендинг · расчёт стоимости · форма заявки",
      en: "Next.js · landing page · cost estimate · request form",
    },
    ru: {
      title: "АкваГлубина — бурение скважин",
      metaTitle: "АкваГлубина — кейс",
      task: "Лендинг буровой компании: объяснить услугу, дать рассчитать стоимость и оставить заявку.",
      solution:
        "Одна страница на Next.js. На ней услуга, расчёт стоимости и форма заявки — без перехода по лишним экранам.",
      result:
        "По словам заказчика, заявок через форму стало больше на 30% в первый месяц.",
      check: "Откройте страницу, пройдите расчёт стоимости и дойдите до формы заявки.",
      alt: "Скриншот лендинга АкваГлубина",
      built: [
        "Одна страница: услуга, расчёт и заявка",
        "Блок расчёта стоимости",
        "Форма заявки",
      ],
      stack: ["Next.js", "Адаптивная вёрстка", "Форма на той же странице, что и расчёт"],
    },
    en: {
      title: "AkvaGlubina — well drilling",
      metaTitle: "AkvaGlubina — case",
      task: "A landing page for a drilling company: explain the service, estimate a price, and take a request.",
      solution:
        "One Next.js page. The service, the cost estimate, and the request form sit on it, with no extra screens in between.",
      result:
        "According to the client, requests through the form were up 30% in the first month.",
      check: "Open the page, run the cost estimate, and go as far as the request form.",
      alt: "Screenshot of the AkvaGlubina landing page",
      built: [
        "One page: the service, the estimate, and the request",
        "A cost estimate block",
        "A request form",
      ],
      stack: ["Next.js", "A responsive layout", "The form on the same page as the estimate"],
    },
  },
  {
    slug: "kulerteh",
    category: "client",
    image: "/works/kulerteh.webp",
    live: "https://mellifluous-halva-80d1da.netlify.app/",
    highlight: {
      href: "https://mellifluous-halva-80d1da.netlify.app/request",
      ru: "Страница заявки",
      en: "Request page",
    },
    params: {
      ru: "несколько страниц · услуги · заявка · контакты",
      en: "several pages · services · request · contacts",
    },
    ru: {
      title: "КулЭрТэх — ремонт кондиционеров",
      metaTitle: "КулЭрТэх — кейс",
      task: "Сайт компании по ремонту и монтажу кондиционеров: услуги, контакты и заявка.",
      solution:
        "Несколько страниц. На услугах — ремонт кондиционеров, монтаж сплит-систем и холодильное оборудование. Отдельно собраны страница о компании, контакты и заявка.",
      result: "Сайт открыт: услуги, телефон и форма заявки на своих страницах.",
      check: "Откройте «Услуги», затем страницу заявки, и проверьте, что телефон на месте.",
      alt: "Скриншот сайта КулЭрТэх групп",
      built: [
        "Главная, услуги, о компании, контакты и заявка",
        "Три направления: ремонт кондиционеров, монтаж, холодильное оборудование",
        "Форма заявки на отдельной странице",
        "Телефон в шапке и в подвале",
      ],
      stack: ["Отдельные HTML-страницы под каждую задачу", "Форма заявки", "Адаптивная вёрстка"],
    },
    en: {
      title: "KulerTekh — air-conditioner repair",
      metaTitle: "KulerTekh — case",
      task: "A site for an air-conditioner repair and installation company: services, contacts, and a request.",
      solution:
        "Several pages. The services page covers air-conditioner repair, split-system installation, and refrigeration equipment. The company page, contacts, and the request each have their own page.",
      result: "The site is online: services, a phone number, and a request form on their own pages.",
      check: "Open Services, then the request page, and check that the phone number is there.",
      alt: "Screenshot of the KulerTekh site",
      built: [
        "Home, services, about, contacts, and a request",
        "Three lines: repair, installation, refrigeration equipment",
        "A request form on its own page",
        "The phone number in the header and the footer",
      ],
      stack: ["A separate HTML page for each task", "A request form", "A responsive layout"],
    },
  },
  {
    slug: "sellers-analytics",
    category: "own",
    image: "/works/sellers.webp",
    live: "https://sellers-analytics-landing.vercel.app/",
    highlight: {
      href: "https://sellers-analytics-landing.vercel.app/#calculator",
      ru: "Калькулятор",
      en: "Calculator",
    },
    params: {
      ru: "HTML/CSS/JS · калькулятор · без API-токена · тарифы",
      en: "HTML/CSS/JS · calculator · no API token · tariffs",
    },
    ru: {
      title: "Аналитика и сверка поставок WB и Ozon",
      metaTitle: "Аналитика WB и Ozon — кейс",
      task: "Показать селлерам Wildberries и Ozon, как устроены прибыль и сверка поставок, и принять заявку без передачи API-токена.",
      solution:
        "Собственный лендинг на HTML, CSS и JS. Калькулятор потерь и окупаемости на ползунках, пример сводки поставки и три тарифа. Отдельный блок отвечает на возражение: сверка идёт без передачи API-токена, по Excel и накладным. Первая сверка поставки на странице бесплатная.",
      result:
        "Страница открыта: калькулятор, тарифы и заявка в Telegram. Цифры в примере сводки и в калькуляторе помечены как демонстрационные — это не отчёт конкретного селлера.",
      check: "Подвигайте ползунки калькулятора и откройте блок тарифов.",
      alt: "Скриншот лендинга аналитики поставок Wildberries и Ozon",
      built: [
        "Калькулятор потерь и окупаемости: оборот, число поставок и процент расхождений задаются ползунками",
        "Пример сводки поставки с пометкой, что цифры демонстрационные",
        "Тарифы: таблица прибыли, сводка в Telegram, сверка поставок",
        "Блок «без передачи API-токена»: Excel, CSV и накладные",
        "Первая сверка поставки указана как бесплатная",
      ],
      stack: [
        "HTML, CSS и JS, без конструктора",
        "Расчёт калькулятора в браузере, в js/calc.js",
        "Заявка уходит в Telegram",
      ],
    },
    en: {
      title: "WB and Ozon supply analytics",
      metaTitle: "WB and Ozon analytics — case",
      task: "Show Wildberries and Ozon sellers how profit and a supply check work, and take a request without an API token.",
      solution:
        "My own landing page in HTML, CSS, and JS. A loss and payback calculator with sliders, a sample delivery summary, and three tariffs. A separate block answers the objection: the check runs without an API token, from Excel and invoices. The first delivery reconciliation on the page is free.",
      result:
        "The page is online: the calculator, the tariffs, and a Telegram request. The sample summary and the calculator are marked as demonstration figures — not a report for a specific seller.",
      check: "Move the calculator sliders and open the tariffs.",
      alt: "Screenshot of the Wildberries and Ozon supply analytics landing page",
      built: [
        "A loss and payback calculator: turnover, deliveries per month, and the mismatch percent are sliders",
        "A sample delivery summary marked as demonstration figures",
        "Tariffs: a profit sheet, a Telegram summary, and delivery reconciliation",
        "A “no API token” block: Excel, CSV, and invoices",
        "The first delivery reconciliation is listed as free",
      ],
      stack: [
        "HTML, CSS, and JS, not a website builder",
        "The calculator runs in the browser, in js/calc.js",
        "The request opens Telegram",
      ],
    },
  },
  {
    slug: "bugtrakt",
    category: "demo",
    image: "/works/bugtrakt.webp",
    live: "https://bugtrakt.vercel.app/",
    highlight: {
      href: "https://bugtrakt.vercel.app/kp.html",
      ru: "Мгновенное КП",
      en: "Instant proposal",
    },
    params: {
      ru: "8 страниц · 3–4 дня · HTML/CSS/JS · КП в PDF",
      en: "8 pages · 3–4 days · HTML/CSS/JS · proposal PDF",
    },
    ru: {
      title: "Бугтракт",
      metaTitle: "Бугтракт — кейс",
      task: "Сайт перевозчика, на котором ставку можно прикинуть сразу: вилка цены, срок и PDF, а не только формы «мы перезвоним».",
      solution:
        "Восемь страниц на HTML, CSS и JS. «Мгновенное КП» считает вилку цены и срок доставки в браузере по одному файлу тарифов, без платных картографических API, и собирает PDF на бланке «Бугтракт». Рядом готовится текст копии для менеджера. На главной — шесть пунктов, что проверить до заявки. В разметке Service, Offer и OfferCatalog, есть карта сайта.",
      result:
        "Демо-решение. Заявка на сайте никуда не отправляется, а копия для менеджера только показывается на экране.",
      check: "Откройте «Мгновенное КП», заполните маршрут и получите вилку, срок и PDF.",
      alt: "Скриншот главной страницы сайта Бугтракт",
      built: [
        "Страницы направлений, услуг, автопарка, документов, контактов и «Мгновенное КП»",
        "Расчёт вилки цены и срока по маршруту, типу перевозки и грузу",
        "PDF коммерческого предложения на бланке «Бугтракт»",
        "Текст копии для менеджера на экране",
        "Чеклист из шести пунктов, что можно проверить до заявки",
      ],
      stack: [
        "HTML, CSS и JS",
        "Тарифы в одном файле, assets/kp/tariffs.js. Платных API и ключей карт нет: так написано в самом файле",
        "Вилка считается в браузере, PDF собирается на устройстве",
        "В демо копия менеджеру не уходит в почту и не уходит в Telegram: на экране точка, куда это подключается у живого клиента",
        "Schema.org: Service, Offer, OfferCatalog. Карта сайта — sitemap.xml",
      ],
    },
    en: {
      title: "Bugtrakt",
      metaTitle: "Bugtrakt — case",
      task: "A carrier site where a rate can be sketched at once: a price range, a delivery time, and a PDF, not only a “we will call you back” form.",
      solution:
        "Eight pages in HTML, CSS, and JS. “Instant proposal” calculates a price range and a delivery time in the browser from a single tariff file, with no paid map APIs, and builds a PDF on Bugtrakt letterhead. A manager copy is prepared next to it. The homepage has a six-point list of what to check before an order. The markup includes Service, Offer, and OfferCatalog, and there is a sitemap.",
      result:
        "A demo solution. A request on the site is not sent anywhere, and the manager copy is only shown on screen.",
      check: "Open “Instant proposal”, fill in a route, and get a range, a delivery time, and a PDF.",
      alt: "Screenshot of the Bugtrakt homepage",
      built: [
        "Pages for routes, services, the fleet, documents, contacts, and the instant proposal",
        "A price range and a delivery time from the route, the shipment type, and the cargo",
        "A proposal PDF on Bugtrakt letterhead",
        "Manager-copy text on screen",
        "A six-point list of what can be checked before an order",
      ],
      stack: [
        "HTML, CSS, and JS",
        "Tariffs live in one file, assets/kp/tariffs.js. The file itself says there are no paid APIs and no map keys",
        "The range is calculated in the browser, and the PDF is built on the device",
        "In the demo the manager copy is not emailed and is not sent to Telegram: the screen is the point where a live client’s delivery would be connected",
        "Schema.org: Service, Offer, OfferCatalog. The sitemap is sitemap.xml",
      ],
    },
  },
  {
    slug: "nemanfrost",
    category: "demo",
    image: "/works/nemanfrost.webp",
    live: "https://nemanfrost.vercel.app/",
    params: {
      ru: "Astro · 8 страниц · график температуры · LocalBusiness",
      en: "Astro · 8 pages · temperature chart · LocalBusiness",
    },
    ru: {
      title: "Неманфрост",
      metaTitle: "Неманфрост — кейс",
      task: "Сайт рефрижераторных перевозок, на котором видны температура в рейсе, режимы груза и типичные сбои холодовой цепи.",
      solution:
        "Многостраничный сайт на Astro, в карте сайта восемь адресов. На главной — график температуры за рейс, таблица режимов для шести типов груза и шесть сценариев, что обычно идёт не так и как это предотвращают. В разметке LocalBusiness и FAQPage.",
      result:
        "Демо-решение. Форма на сайте помечена как демо и данные не отправляет. График, таблицу грузов и сценарии можно посмотреть на главной.",
      check:
        "На главной найдите график температуры, таблицу «что возим и при какой температуре» и блок из шести сбоев.",
      alt: "Скриншот главной страницы сайта Неманфрост",
      built: [
        "Страницы услуг, направлений, контроля температуры, автопарка, документов и контактов",
        "График температуры на главной: пример рейса внутри заданного режима",
        "Таблица из шести типов груза с режимом в кузове",
        "Шесть типичных сбоев холодовой цепи и что с ними делают до рейса и в пути",
        "Блок вопросов и ответов",
      ],
      stack: [
        "Astro",
        "Schema.org: LocalBusiness и FAQPage",
        "Карта сайта — sitemap.xml, восемь адресов",
      ],
    },
    en: {
      title: "Nemanfrost",
      metaTitle: "Nemanfrost — case",
      task: "A refrigerated-transport site that shows the temperature on a trip, cargo modes, and the usual cold-chain failures.",
      solution:
        "A multi-page Astro site, with eight addresses in the sitemap. The homepage has a trip temperature chart, a mode table for six cargo types, and six scenarios of what usually goes wrong and how that is prevented. The markup includes LocalBusiness and FAQPage.",
      result:
        "A demo solution. The form is marked as a demo and does not send the data. The chart, the cargo table, and the scenarios are on the homepage.",
      check:
        "On the homepage, find the temperature chart, the “what we carry and at what temperature” table, and the block of six failures.",
      alt: "Screenshot of the Nemanfrost homepage",
      built: [
        "Pages for services, routes, temperature control, the fleet, documents, and contacts",
        "A temperature chart on the homepage: a sample trip inside the set mode",
        "A table of six cargo types with the mode in the trailer",
        "Six typical cold-chain failures and what is done about them before and during the trip",
        "A questions block",
      ],
      stack: [
        "Astro",
        "Schema.org: LocalBusiness and FAQPage",
        "The sitemap is sitemap.xml, eight addresses",
      ],
    },
  },
  {
    slug: "snezhnaya-dubrova",
    category: "demo",
    image: "/works/snezhnaya.webp",
    live: "https://snezhnaya-dubrova.vercel.app/",
    params: {
      ru: "React · Vite · одна страница · агроусадьба",
      en: "React · Vite · one page · country stay",
    },
    ru: {
      title: "Снежная Дуброва",
      metaTitle: "Снежная Дуброва — кейс",
      task: "Показать агроусадьбу так, чтобы гость увидел дома, что входит в проживание, и мог написать в мессенджер.",
      solution:
        "Одностраничный сайт на React и Vite. Дома, баня, что входит в сутки, вопросы и запись в Viber или Telegram. В разметке LodgingBusiness и FAQPage.",
      result: "Демо-решение для агроусадьбы и гостевого дома. Сайт открыт, его можно пролистать целиком.",
      check: "Проверьте блоки домов и бани и кнопку записи в мессенджер.",
      alt: "Скриншот главной страницы сайта Снежная Дуброва",
      built: [
        "Одна страница: дома, баня, цена суток, вопросы",
        "Запись в Viber или Telegram",
        "Разметка LodgingBusiness и FAQPage",
      ],
      stack: ["React и Vite", "Одна страница", "Данные усадьбы вынесены в конфиг"],
    },
    en: {
      title: "Snezhnaya Dubrova",
      metaTitle: "Snezhnaya Dubrova — case",
      task: "Show a country stay so a guest can see the houses, what is included, and write in a messenger.",
      solution:
        "A single-page site in React and Vite. Houses, the banya, what a night includes, questions, and booking via Viber or Telegram. The markup includes LodgingBusiness and FAQPage.",
      result: "A demo solution for a country stay and a guest house. The site is online and can be looked through.",
      check: "Check the house and banya blocks and the messenger booking button.",
      alt: "Screenshot of the Snezhnaya Dubrova homepage",
      built: [
        "One page: houses, the banya, the nightly price, questions",
        "Booking via Viber or Telegram",
        "LodgingBusiness and FAQPage markup",
      ],
      stack: ["React and Vite", "One page", "The stay’s data lives in a config"],
    },
  },
  {
    slug: "nordline",
    category: "demo",
    image: "/works/nordline.webp",
    live: "https://catalog-portfolio-five.vercel.app/",
    github: "https://github.com/revei123/catalog-portfolio",
    highlight: {
      href: "https://catalog-portfolio-five.vercel.app/catalog",
      ru: "Открыть каталог",
      en: "Open the catalog",
    },
    params: {
      ru: "TypeScript · Next.js · 12 категорий · 43 позиции",
      en: "TypeScript · Next.js · 12 categories · 43 items",
    },
    ru: {
      title: "NORDLINE — каталог промышленного оборудования",
      metaTitle: "NORDLINE — кейс",
      task: "Каталог промышленного оборудования: категории, поиск, фильтры и карточка позиции, из которой можно запросить предложение.",
      solution:
        "Сайт на TypeScript и Next.js. На главной 12 категорий и 43 позиции. В каталоге поиск по названию и артикулу и фильтр по категории. У позиции своя карточка, есть запрос предложения.",
      result: "Демо-решение. Каталог открыт: категорию можно отфильтровать и открыть карточку.",
      check: "Откройте каталог, включите фильтр категории и зайдите в карточку позиции.",
      alt: "Скриншот каталога NORDLINE",
      built: [
        "Главная с 12 категориями",
        "Каталог: поиск по названию и артикулу, фильтр по категории",
        "43 позиции",
        "Карточка позиции и запрос предложения",
        "Страницы о компании и контактов",
      ],
      stack: [
        "TypeScript и Next.js",
        "В разметке каталога Organization и список позиций",
        "Репозиторий: revei123/catalog-portfolio",
      ],
    },
    en: {
      title: "NORDLINE — industrial equipment catalog",
      metaTitle: "NORDLINE — case",
      task: "An industrial equipment catalog: categories, search, filters, and an item page from which a quote can be requested.",
      solution:
        "A TypeScript and Next.js site. The homepage lists 12 categories and 43 items. The catalog searches by name and SKU and filters by category. Each item has its own page, and there is a quote request.",
      result: "A demo solution. The catalog is online: a category can be filtered and an item page opened.",
      check: "Open the catalog, turn on a category filter, and open an item page.",
      alt: "Screenshot of the NORDLINE catalog",
      built: [
        "A homepage with 12 categories",
        "A catalog: search by name and SKU, filter by category",
        "43 items",
        "An item page and a quote request",
        "About and contact pages",
      ],
      stack: [
        "TypeScript and Next.js",
        "The catalog markup includes Organization and an item list",
        "Repository: revei123/catalog-portfolio",
      ],
    },
  },
  {
    slug: "sensorika",
    category: "demo",
    image: "/works/sensorika.webp",
    live: "https://sensorika-klinicheskij-psiholog.vercel.app/",
    github: "https://github.com/revei123/clinical-psychologist-redesign",
    extra: [
      {
        href: "https://sensoricateam.ru/klinicheskij-psiholog",
        ru: "Исходная страница",
        en: "The original page",
      },
    ],
    params: {
      ru: "TypeScript · Next.js · десктоп · мобильная 390px",
      en: "TypeScript · Next.js · desktop · mobile 390px",
    },
    ru: {
      title: "Редизайн сайта клинического психолога",
      metaTitle: "Сенсорика — кейс",
      task: "Редизайн посадочной «Клинический психолог»: первые экраны, мобильная версия и короткое объяснение, что и зачем изменено.",
      solution:
        "Материалы на TypeScript и Next.js. Живой прототип десктопа, та же страница в рамке 390px и сравнение «было → стало → зачем». Это формат тестового задания, не замена боевого сайта.",
      result:
        "Демо-решение. Прототип и объяснение правок можно открыть. Исходная страница клиники остаётся на sensoricateam.ru.",
      check: "Откройте десктоп, мобильную версию в рамке 390px и блок «было → стало».",
      alt: "Скриншот прототипа редизайна страницы клинического психолога",
      built: [
        "Десктоп: оффер, цена, специалисты, процесс",
        "Мобильная версия в рамке 390px, одна колонка и липкая кнопка записи",
        "Сравнение с исходной страницей: было, стало, зачем",
      ],
      stack: [
        "TypeScript и Next.js",
        "Три экрана материалов: /desktop, /mobile, /presentation",
        "Репозиторий: revei123/clinical-psychologist-redesign",
      ],
    },
    en: {
      title: "Redesign of a clinical psychologist’s page",
      metaTitle: "Sensorika — case",
      task: "A redesign of the “Clinical psychologist” landing page: the first screens, a mobile version, and a short note on what changed and why.",
      solution:
        "Materials in TypeScript and Next.js. A live desktop prototype, the same page in a 390px frame, and a “before → after → why” comparison. This is the format of a test assignment, not a replacement of the live site.",
      result:
        "A demo solution. The prototype and the explanation of the edits can be opened. The clinic’s original page stays on sensoricateam.ru.",
      check: "Open the desktop, the mobile version in the 390px frame, and the “before → after” block.",
      alt: "Screenshot of the clinical psychologist page redesign prototype",
      built: [
        "Desktop: the offer, the price, the specialists, the process",
        "A mobile version in a 390px frame, one column, and a sticky booking button",
        "A comparison with the original page: before, after, why",
      ],
      stack: [
        "TypeScript and Next.js",
        "Three material screens: /desktop, /mobile, /presentation",
        "Repository: revei123/clinical-psychologist-redesign",
      ],
    },
  },
  {
    slug: "kuzurova",
    category: "demo",
    image: "/works/kuzurova.webp",
    live: "https://kuzurova-site.vercel.app/",
    github: "https://github.com/revei123/kuzurova-site",
    highlight: {
      href: "https://kuzurova-site.vercel.app/services",
      ru: "Услуги",
      en: "Services",
    },
    params: {
      ru: "TypeScript · Next.js · услуги · практика · блог",
      en: "TypeScript · Next.js · services · practice · blog",
    },
    ru: {
      title: "Сайт юридической практики — Кузурова Дарья Дмитриевна",
      metaTitle: "Кузурова — кейс",
      task: "Сайт частной юридической практики: услуги, разбор практики, блог и запись на консультацию.",
      solution:
        "Многостраничный сайт на TypeScript и Next.js. Шесть направлений услуг, каждая на своей странице, плюс практика, блог и контакты. В разметке LegalService и Person. На прототипе портрет демонстрационный: образование и стаж не заполнены, подтверждённых сведений для них на странице нет.",
      result: "Демо-решение. Страницы услуг, практики и блога можно открыть и прочитать.",
      check: "Откройте услугу, материал практики и страницу контактов.",
      alt: "Скриншот сайта юридической практики Кузуровой Дарьи Дмитриевны",
      built: [
        "Шесть услуг, у каждой своя страница",
        "Практика, блог и запись",
        "Страницы обо мне и контактов",
        "Разметка LegalService и Person",
      ],
      stack: [
        "TypeScript и Next.js",
        "Портрет на прототипе демонстрационный: образование и стаж на странице не указаны",
        "Репозиторий: revei123/kuzurova-site",
      ],
    },
    en: {
      title: "A law practice site — Darya Kuzurova",
      metaTitle: "Kuzurova — case",
      task: "A site for a private law practice: services, practice notes, a blog, and a way to book a consultation.",
      solution:
        "A multi-page site in TypeScript and Next.js. Six service lines, each on its own page, plus practice, a blog, and contacts. The markup includes LegalService and Person. The portrait on the prototype is a demonstration: education and years of practice are not filled in, because the page has no confirmed facts for them.",
      result: "A demo solution. The service, practice, and blog pages can be opened and read.",
      check: "Open a service, a practice note, and the contact page.",
      alt: "Screenshot of Darya Kuzurova’s law practice site",
      built: [
        "Six services, each on its own page",
        "Practice, a blog, and booking",
        "About and contact pages",
        "LegalService and Person markup",
      ],
      stack: [
        "TypeScript and Next.js",
        "The portrait on the prototype is a demonstration: education and years of practice are not listed on the page",
        "Repository: revei123/kuzurova-site",
      ],
    },
  },
  {
    slug: "3dsmax-camera-animator",
    category: "automation",
    image: "/works/maxscript.webp",
    github: "https://github.com/revei123/3dsmax-camera-animator",
    params: {
      ru: "MAXScript · 3ds Max · V-Ray",
      en: "MAXScript · 3ds Max · V-Ray",
    },
    ru: {
      title: "Скрипт камеры для 3ds Max",
      metaTitle: "Скрипт камеры для 3ds Max — кейс",
      task: "Убрать ручную сборку облёта камер и подготовку сцены к рендеру.",
      solution:
        "Скрипт на MAXScript. Он собирает одну анимированную камеру по камерам сцены, настраивает путь и имя файла рендера и параметры V-Ray. Если перед запуском зажат Shift, в облёт попадают только выделенные камеры.",
      result:
        "Скрипт передан клиенту. В отзыве заказчик пишет, что сцены к рендеру готовятся скриптом. Отзыв есть на Workzilla.",
      check: "Откройте репозиторий и прочитайте, что скрипт делает с камерами и с рендером.",
      alt: "Скриншот репозитория 3ds Max Camera Animator",
      built: [
        "Одна анимированная камера по камерам сцены",
        "Режим Shift: только выделенные камеры",
        "Путь и имя файла рендера",
        "Параметры V-Ray",
      ],
      stack: ["MAXScript", "3ds Max 2018 и новее", "V-Ray, включая Legacy Physical Camera"],
    },
    en: {
      title: "Camera script for 3ds Max",
      metaTitle: "3ds Max camera script — case",
      task: "Remove the manual work of building a camera fly-through and preparing a scene for render.",
      solution:
        "A MAXScript. It builds one animated camera through the scene cameras, sets the render path and file name, and sets V-Ray parameters. If Shift is held before launch, only the selected cameras are included.",
      result:
        "The script was delivered to the client. In the review the client writes that scenes are prepared for render by the script. The review is on Workzilla.",
      check: "Open the repository and read what the script does with cameras and with the render.",
      alt: "Screenshot of the 3ds Max Camera Animator repository",
      built: [
        "One animated camera through the scene cameras",
        "A Shift mode: selected cameras only",
        "The render path and file name",
        "V-Ray parameters",
      ],
      stack: ["MAXScript", "3ds Max 2018 and newer", "V-Ray, including the Legacy Physical Camera"],
    },
  },
  {
    slug: "smart-job-bot",
    category: "automation",
    image: "/works/smart-job.webp",
    github: "https://github.com/revei123/smart-job-telegram-bot",
    params: {
      ru: "Python · python-telegram-bot · SQLite · резюме",
      en: "Python · python-telegram-bot · SQLite · resume",
    },
    ru: {
      title: "Telegram-бот подбора удалённых вакансий",
      metaTitle: "Бот подбора вакансий — кейс",
      task: "Бот, который собирает профиль, принимает резюме и показывает ленту удалённых вакансий под этот профиль.",
      solution:
        "Бот на Python, библиотека python-telegram-bot, данные в SQLite. Профиль: роль, уровень, формат работы. Резюме принимается файлом PDF, DOC, DOCX или текстом. Лента фильтруется по профилю, в том числе по ролям AI/ML. Вакансию можно сохранить или скрыть. В админке — добавить вакансию и отправить рассылку. Сервер, на котором работает бот, оплачивается отдельно.",
      result: "Код бота на Python открыт на GitHub: профиль, резюме, лента и админка.",
      check: "Откройте job_bot.py: команды профиля, загрузка резюме, лента и админ-панель.",
      alt: "Скриншот репозитория Telegram-бота подбора вакансий",
      built: [
        "Онбординг: роль, уровень, формат работы",
        "Профиль и резюме в SQLite",
        "Резюме файлом или текстом",
        "Лента вакансий с фильтрами по профилю, включая AI/ML",
        "Сохранить, скрыть, откликнуться",
        "Админ-панель: добавить вакансию и рассылка",
      ],
      stack: [
        "Python и python-telegram-bot",
        "SQLite",
        "Сервер для бота оплачивается отдельно",
      ],
    },
    en: {
      title: "Telegram bot for remote job matching",
      metaTitle: "Job-matching bot — case",
      task: "A bot that collects a profile, takes a resume, and shows a feed of remote jobs for that profile.",
      solution:
        "A Python bot, the python-telegram-bot library, data in SQLite. The profile is a role, a level, and a work format. A resume is accepted as a PDF, DOC, or DOCX file, or as text. The feed is filtered by the profile, including AI/ML roles. A job can be saved or hidden. The admin panel can add a job and send a broadcast. The server the bot runs on is paid separately.",
      result: "The Python bot is on GitHub: the profile, the resume, the feed, and the admin panel.",
      check: "Open job_bot.py: the profile commands, the resume upload, the feed, and the admin panel.",
      alt: "Screenshot of the job-matching Telegram bot repository",
      built: [
        "Onboarding: role, level, work format",
        "Profile and resume in SQLite",
        "A resume as a file or as text",
        "A job feed filtered by the profile, including AI/ML",
        "Save, hide, apply",
        "An admin panel: add a job and broadcast",
      ],
      stack: [
        "Python and python-telegram-bot",
        "SQLite",
        "The server for the bot is paid separately",
      ],
    },
  },
  {
    slug: "food-delivery-bot",
    category: "automation",
    image: "/works/food-bot.webp",
    github: "https://github.com/revei123/food-delivery-telegram-bot",
    params: {
      ru: "Python · aiogram · корзина · заказ · админка",
      en: "Python · aiogram · cart · checkout · admin",
    },
    ru: {
      title: "Telegram-бот доставки еды",
      metaTitle: "Бот доставки еды — кейс",
      task: "Принять заказ еды в Telegram: меню, корзина и оформление, без звонка оператору на каждый шаг.",
      solution:
        "Бот на Python и aiogram, данные в SQLite. Корзина: добавить блюдо, убрать, изменить количество. Оформление идёт шагами: адрес, время, способ оплаты, подтверждение. В админке — блюда и их наличие, заказы и статусы, рассылка. Сервер, на котором работает бот, оплачивается отдельно.",
      result: "Код бота на Python открыт на GitHub: корзина, оформление заказа и админка.",
      check: "Откройте food_bot.py: корзина, шаги заказа и команды админки.",
      alt: "Скриншот репозитория Telegram-бота доставки еды",
      built: [
        "Меню и карточка блюда",
        "Корзина: состав и количество",
        "Оформление: адрес, время, оплата, подтверждение",
        "Админ-панель: блюда, наличие, заказы и статусы, рассылка",
      ],
      stack: ["Python и aiogram", "SQLite", "Сервер для бота оплачивается отдельно"],
    },
    en: {
      title: "Food delivery Telegram bot",
      metaTitle: "Food delivery bot — case",
      task: "Take a food order in Telegram: a menu, a cart, and checkout, without a call to an operator at every step.",
      solution:
        "A Python and aiogram bot, data in SQLite. The cart can add a dish, remove it, and change the quantity. Checkout goes in steps: address, time, payment, confirmation. The admin panel covers dishes and whether they are available, orders and statuses, and a broadcast. The server the bot runs on is paid separately.",
      result: "The Python bot is on GitHub: the cart, checkout, and the admin panel.",
      check: "Open food_bot.py: the cart, the order steps, and the admin commands.",
      alt: "Screenshot of the food delivery Telegram bot repository",
      built: [
        "A menu and a dish card",
        "A cart: items and quantity",
        "Checkout: address, time, payment, confirmation",
        "An admin panel: dishes, availability, orders and statuses, a broadcast",
      ],
      stack: ["Python and aiogram", "SQLite", "The server for the bot is paid separately"],
    },
  },
];

export function getWork(slug: string) {
  return WORKS.find((work) => work.slug === slug);
}
