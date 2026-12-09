/*
 * Дерево сторінок навігатора — ЄДИНЕ місце, де воно записане.
 *
 * Формат:
 *   - сторінка: { title: "Назва", path: "шлях/від/кореня.html", children: [ ...вкладені сторінки ] }
 *   - гілка:    { branch: "Назва гілки", pages: [ ...сторінки ] }
 * Шляхи — відносно кореня репо, без "./" на початку.
 * У дерево потрапляють лише сторінки, які вже існують.
 * Гілка з'являється разом зі своєю першою сторінкою.
 */
window.NAV_TREE = [
  { title: "Стартова сторінка", path: "index.html" },
  {
    branch: "Ресерч",
    pages: [
      { title: "Research · зведення", path: "research/research.html" }
    ]
  },
  {
    branch: "Дослідження",
    pages: [
      { title: "03 · Конкуренти", path: "research/notes/03-competitors.html" },
      { title: "04 · Матриця конкурентів", path: "research/notes/04-matrix.html" },
      { title: "05 · Бенчмарк", path: "research/notes/05-benchmark.html" },
      { title: "06 · Патерни", path: "research/notes/06-patterns.html" },
      { title: "Скріни", path: "research/screens/index.html" }
    ]
  }
];
