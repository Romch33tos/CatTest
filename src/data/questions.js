export const questions = [
  {
    id: 1,
    text: 'Как ты обычно просыпаешься?',
    options: [
      { text: 'Медленно, как булочка в духовке', emoji: '🥐', points: { bun: 2, philosopher: 1 } },
      { text: 'Сразу с режимом «тыгыдык»', emoji: '⚡', points: { zoomer: 2, hunter: 1 } },
      { text: 'Сначала полежу и подумаю о жизни', emoji: '🌅', points: { philosopher: 2, bun: 1 } },
      { text: 'Проверяю, не принесли ли еду', emoji: '🍽️', points: { king: 2, bun: 1 } },
    ],
  },
  {
    id: 2,
    text: 'Что для тебя идеальный завтрак?',
    options: [
      { text: 'Что-нибудь тёплое и уютное', emoji: '🥣', points: { bun: 2, philosopher: 1 } },
      { text: 'Схватить на бегу и дальше по делам', emoji: '🏃', points: { zoomer: 2, hunter: 1 } },
      { text: 'Кофе и долгие размышления у окна', emoji: '☕', points: { philosopher: 2 } },
      { text: 'Королевский пир — я же не простой котик', emoji: '👑', points: { king: 2, bun: 1 } },
    ],
  },
  {
    id: 3,
    text: 'Закрытая дверь. Твоя реакция?',
    options: [
      { text: 'Стою и жалобно мяукаю, пока не откроют', emoji: '🚪', points: { bun: 1, king: 2 } },
      { text: 'Начинаю штурм с разбега', emoji: '💥', points: { zoomer: 2, hunter: 1 } },
      { text: 'Ухожу с достоинством: значит, не очень-то и хотелось', emoji: '🚶', points: { philosopher: 2, king: 1 } },
      { text: 'Смотрю в щёлку и охраняю тайну двери', emoji: '👀', points: { hunter: 2, philosopher: 1 } },
    ],
  },
  {
    id: 4,
    text: 'Как у тебя проходит ночной тыгыдык?',
    options: [
      { text: 'Я сплю. Тыгыдык — это не про меня', emoji: '😴', points: { bun: 2, philosopher: 1 } },
      { text: 'Полная скорость, три коридора, один диван', emoji: '🌙', points: { zoomer: 3 } },
      { text: 'Тихо охочусь за тенями и красной точкой', emoji: '🔴', points: { hunter: 3 } },
      { text: 'Проверяю, как спят мои подданные', emoji: '🛏️', points: { king: 2, bun: 1 } },
    ],
  },
  {
    id: 5,
    text: 'Что ты думаешь о коробках?',
    options: [
      { text: 'Коробка — это дом, крепость и трон', emoji: '📦', points: { king: 3 } },
      { text: 'Главное — влезть, даже если я больше коробки', emoji: '😹', points: { zoomer: 2, bun: 1 } },
      { text: 'Интересно, что внутри. Надо проверить', emoji: '🔍', points: { hunter: 2, philosopher: 1 } },
      { text: 'Сяду рядом и буду философствовать', emoji: '🧘', points: { philosopher: 2, bun: 1 } },
    ],
  },
  {
    id: 6,
    text: 'Ты нашёл еду, которую не заказывал. Что дальше?',
    options: [
      { text: 'Беру аккуратно и благодарно', emoji: '🐾', points: { bun: 2, king: 1 } },
      { text: 'Сначала обнюхаю и проведу расследование', emoji: '🕵️', points: { hunter: 2, philosopher: 1 } },
      { text: 'Съем всё быстро, пока не заметили', emoji: '😋', points: { zoomer: 2, bun: 1 } },
      { text: 'Это моё по праву. Я же король', emoji: '👑', points: { king: 2, hunter: 1 } },
    ],
  },
  {
    id: 7,
    text: 'Твой любимый способ провести вечер?',
    options: [
      { text: 'Свернуться клубочком и мурчать', emoji: '🧶', points: { bun: 2, philosopher: 1 } },
      { text: 'Гонять всё, что движется', emoji: '🎯', points: { hunter: 2, zoomer: 1 } },
      { text: 'Смотреть в окно и думать о вечном', emoji: '🪟', points: { philosopher: 2 } },
      { text: 'Лежать на самом лучшем месте и принимать почести', emoji: '🛋️', points: { king: 3 } },
    ],
  },
  {
    id: 8,
    text: 'Незнакомец пришёл в дом. Что ты делаешь?',
    options: [
      { text: 'Прячусь под кроватью и наблюдаю', emoji: '🫣', points: { hunter: 2, philosopher: 1 } },
      { text: 'Выхожу с видом хозяина: это ко мне', emoji: '🤝', points: { king: 2, bun: 1 } },
      { text: 'Сразу лезу знакомиться и обнюхивать', emoji: '👃', points: { zoomer: 2, bun: 1 } },
      { text: 'Сажусь в стороне и делаю вид, что не заметил', emoji: '😼', points: { philosopher: 2, king: 1 } },
    ],
  },
  {
    id: 9,
    text: 'Как ты относишься к воде?',
    options: [
      { text: 'Вода — это катастрофа, обхожу стороной', emoji: '🙅', points: { bun: 2, king: 1 } },
      { text: 'Лапкой потрогаю — и хватит', emoji: '💧', points: { philosopher: 2, hunter: 1 } },
      { text: 'Могу устроить заплыв и брызги', emoji: '🏊', points: { zoomer: 2, hunter: 1 } },
      { text: 'Мне приносят воду в лучшей миске', emoji: '🥣', points: { king: 3 } },
    ],
  },
  {
    id: 10,
    text: 'Что ты делаешь с упавшим листом/фантиком?',
    options: [
      { text: 'Это добыча! Ловлю и обезвреживаю', emoji: '🍂', points: { hunter: 2, zoomer: 1 } },
      { text: 'Смотрю, как он летит, и размышляю', emoji: '🍃', points: { philosopher: 2 } },
      { text: 'Игнорирую, у меня важные лежания', emoji: '😴', points: { bun: 2, king: 1 } },
      { text: 'Сяду сверху — теперь это мой трон', emoji: '👑', points: { king: 2, hunter: 1 } },
    ],
  },
  {
    id: 11,
    text: 'Как ты выражаешь любовь?',
    options: [
      { text: 'Мурчу и трусь об ноги', emoji: '🧡', points: { bun: 2, philosopher: 1 } },
      { text: 'Приношу «подарки» и показываю добычу', emoji: '🎁', points: { hunter: 2, zoomer: 1 } },
      { text: 'Сижу рядом, молча и преданно', emoji: '🤍', points: { philosopher: 2, bun: 1 } },
      { text: 'Разрешаю почесать за ушком. Это честь', emoji: '👑', points: { king: 2, bun: 1 } },
    ],
  },
  {
    id: 12,
    text: 'Твой девиз по жизни?',
    options: [
      { text: 'Главное — уют и тепло', emoji: '🛌', points: { bun: 2, philosopher: 1 } },
      { text: 'Быстрее, выше, громче!', emoji: '🚀', points: { zoomer: 3 } },
      { text: 'Всё имеет смысл, если присмотреться', emoji: '🔭', points: { philosopher: 3 } },
      { text: 'Я не просто котик, я — легенда', emoji: '👑', points: { king: 3 } },
    ],
  },
]
