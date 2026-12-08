/**
 * Календарь турниров ФБИ.
 *
 * Как добавить новый турнир в Малаховке:
 * 1. Скопируйте объект из `tournaments` с series: "malakhovka"
 * 2. Заполните title / dates / details / status ("soon" | "live" | "past")
 * 3. При необходимости добавьте docId и текст в DOCUMENTS в main.js
 * 4. Обновите страницу — карточка появится в сетке автоматически
 *
 * Марафоны клуба «ВАДА» (Коммунарка) правятся в `marathonSchedule`.
 */
window.FBI_EVENTS = {
  venues: {
    vada: {
      id: "vada",
      name: "Клуб «ВАДА»",
      area: "Коммунарка, Москва",
      full: "Клуб «ВАДА», Коммунарка, Москва",
    },
    malakhovka: {
      id: "malakhovka",
      name: "Клуб «Sivakov Brothers»",
      area: "п.г.т. Малаховка",
      full: "Клуб «Sivakov Brothers», Быковское ш., 48/4, п.г.т. Малаховка, 2 этаж",
    },
  },

  /** График марафонов «ВАДА»: первые месяцы сезонов; ближайший зимний — февраль 2027 */
  marathonSchedule: [
    {
      id: "winter-2027",
      title: "Зимний марафон 2027",
      when: "Февраль 2027",
      venueId: "vada",
      status: "soon",
    },
    {
      id: "spring-2027",
      title: "Весенний марафон 2027",
      when: "Апрель 2027",
      venueId: "vada",
      status: "soon",
    },
    {
      id: "summer-2027",
      title: "Летний марафон 2027",
      when: "Август 2027",
      venueId: "vada",
      status: "soon",
    },
    {
      id: "autumn-2027",
      title: "Осенний марафон 2027",
      when: "Ноябрь 2027",
      venueId: "vada",
      status: "soon",
    },
  ],

  tournaments: [
    {
      id: "champions-league-malakhovka-2026",
      series: "malakhovka",
      status: "soon",
      featured: true,
      closed: true,
      pill: "Закрытый формат",
      dates: "20 декабря 2026",
      highlight: "Только для членов клуба «Sivakov Brothers»",
      title: "«Лига чемпионов»",
      description:
        "Открытая регистрация закрыта. Активным клиентам клуба «Sivakov Brothers» нужно обратиться к управляющему.",
      venueId: "malakhovka",
      details: [
        ["Площадка", "Sivakov Brothers, Быковское ш., 48/4, 2 этаж"],
        ["Дисциплина", "Свободная пирамида"],
        ["Формат", "75 / 90 мин · лимит 60 сек на удар"],
        ["Взнос", "5 000 ₽"],
        ["Призовой фонд", "10 / 7 / 5 тыс. ₽ (топ-3)"],
      ],
      docId: "championsLeague",
      cta: "outline",
      ctaLabel: "Читать Положение",
    },
    {
      id: "winter-marathon-vada-2027",
      series: "vada-marathon",
      status: "soon",
      pill: "Анонс • Марафон",
      dates: "Февраль 2027",
      title: "«Зимний марафон 2027»",
      description:
        "Ближайший марафон клуба «ВАДА» (Коммунарка). Групповой этап и плей-офф с рейтинговым зачётом ФБИ.",
      venueId: "vada",
      details: [
        ["Площадка", "Клуб «ВАДА», Коммунарка"],
        ["Формат", "Групповой этап + плей-офф"],
        ["Столы", "12 футов (русский бильярд)"],
        ["Статус", "Предварительная регистрация"],
      ],
      docId: "winter2027",
      cta: "outline",
    },
    {
      id: "autumn-marathon-vada-2026",
      series: "vada-marathon",
      status: "past",
      pill: "Завершён",
      dates: "Финал — 28 ноября 2026",
      title: "«Осенний марафон 2026»",
      description:
        "Турнир полностью завершён. Московская пирамида, клуб «ВАДА» (Коммунарка). Итоги вошли в текущий рейтинг ФБИ.",
      venueId: "vada",
      details: [
        ["Площадка", "Клуб «ВАДА», Коммунарка, Москва"],
        ["Дисциплина", "Московская пирамида"],
        ["Финал", "28 ноября 2026 г."],
        ["Чемпион", "Алексеев Андрей Олегович"],
        ["Статус", "Итоги подведены"],
      ],
      docId: "autumn2026",
      cta: "outline",
    },
    {
      id: "spring-marathon-vada-2027",
      series: "vada-marathon",
      status: "soon",
      pill: "График • ВАДА",
      dates: "Апрель 2027",
      title: "«Весенний марафон 2027»",
      description:
        "Сезонный марафон в клубе «ВАДА» (Коммунарка) — апрельский цикл после зимнего старта.",
      venueId: "vada",
      details: [
        ["Площадка", "Клуб «ВАДА», Коммунарка"],
        ["Сезон", "Весна 2027"],
        ["Формат", "Марафон ФБИ"],
      ],
      docId: "winter2027",
      cta: "outline",
    },
    {
      id: "summer-marathon-vada-2027",
      series: "vada-marathon",
      status: "soon",
      pill: "График • ВАДА",
      dates: "Август 2027",
      title: "«Летний марафон 2027»",
      description: "Летний цикл марафонов клуба «ВАДА» (Коммунарка).",
      venueId: "vada",
      details: [
        ["Площадка", "Клуб «ВАДА», Коммунарка"],
        ["Сезон", "Лето 2027"],
        ["Формат", "Марафон ФБИ"],
      ],
      docId: "winter2027",
      cta: "outline",
    },
    {
      id: "autumn-marathon-vada-2027",
      series: "vada-marathon",
      status: "soon",
      pill: "График • ВАДА",
      dates: "Ноябрь 2027",
      title: "«Осенний марафон 2027»",
      description: "Осенний марафон 2027 в клубе «ВАДА» (Коммунарка).",
      venueId: "vada",
      details: [
        ["Площадка", "Клуб «ВАДА», Коммунарка"],
        ["Сезон", "Осень 2027"],
        ["Формат", "Марафон ФБИ"],
      ],
      docId: "winter2027",
      cta: "outline",
    },
  ],
};
