# Ahead

Репо: https://github.com/allagrinina88/ahead · Сайт: https://allagrinina88.github.io/ahead/

**See what's ahead.** AI-powered Financial Decision Intelligence Platform.

## Що це

Персональний AI-фінансовий сервіс із банківським інтерфейсом. Користувач завантажує виписки за 12 місяців з одного або кількох банків, а AI будує **Financial Digital Twin** — цифрову модель його фінансового життя. На її основі Ahead прогнозує фінансовий стан і моделює наслідки життєвих рішень.

Курсовий проєкт і портфоліо-кейс з робочим MVP.

## Для кого

Люди 25–65 років, які самі керують особистими чи сімейними фінансами. Головна персона MVP: 28–45 років, IT або фриланс, рахунки у 2+ банках, дохід у кількох валютах, думає про переїзд або дитину.

Ринки: UK (основний), Україна, Іспанія (у порівнянні країн).

## Ключова цінність

Традиційний банкінг показує, що сталося з грошима в минулому. Ahead показує, що може статися в майбутньому.

## MVP

- Завантаження й AI-аналіз виписок (PDF, CSV, XLSX)
- Financial Digital Twin
- Прогноз на 3, 6, 12, 24 місяці
- Моделювання життєвих сценаріїв з порівнянням UK / Україна / Іспанія
- Банки: Monzo, Revolut, Barclays, monobank, ПриватБанк, Santander, BBVA + універсальний CSV-імпорт

## Стек

- Next.js + TypeScript
- Tailwind + shadcn/ui
- Supabase (Postgres, auth, storage; регіон ЄС)
- Vercel
- Claude API (Anthropic)

PWA, mobile first, інтерфейс англійською та українською.

## Документація

Повний продуктовий бриф — у [CLAUDE.md](./CLAUDE.md).

## Артефакти репо

- [index.html](./index.html) — стартова сторінка з описом продукту і навігатором
- [CLAUDE.md](./CLAUDE.md) — продуктовий бриф і робочі правила для агентів
- [_nav/](./_nav/) — навігатор сторінок (дерево — у [`_nav/tree.js`](./_nav/tree.js))
- [research/](./research/) — дослідження
- [research/screens/](./research/screens/) — екрани для дослідження
- [research/screens/index.html](./research/screens/index.html) — галерея скрінів (версія для сайту: https://allagrinina88.github.io/ahead/research/screens/)
- [research/research.md](./research/research.md) — зведення дослідження (кроки 03–06): матриця конкурентів, патерни ринку й відмінності, бенчмарк «Майбутнє» з механізмами для MVP, обраний UX-патерн, прогалини ринку → гіпотези; походження даних (власного акаунта — немає, усе з публічних джерел і Mobbin)
- [research/research.html](./research/research.html) — HTML-версія research.md: одна сторінка для сайту, темна, зі скрінами й таблицями: https://allagrinina88.github.io/ahead/research/research.html
- [research/notes/03-competitors.md](./research/notes/03-competitors.md) — список конкурентів для UX-аналізу (хард / софт / аспіраційні)
- [research/notes/03-competitors.html](./research/notes/03-competitors.html) — HTML-версія 03-competitors.md для сайту: https://allagrinina88.github.io/ahead/research/notes/03-competitors.html
- [research/notes/04-matrix.md](./research/notes/04-matrix.md) — порівняльна матриця 5 конкурентів (перший екран, «чи можу дозволити», «майбутнє», завершення задачі, мова) + три спільні патерни ринку, три відмінності, три відкриті питання до PM
- [research/notes/04-matrix.html](./research/notes/04-matrix.html) — HTML-версія 04-matrix.md для сайту: https://allagrinina88.github.io/ahead/research/notes/04-matrix.html
- [research/notes/05-benchmark.md](./research/notes/05-benchmark.md) — бенчмарк виміру «Майбутнє»: 8 критеріїв, 5 фінансових еталонів (Wealthfront, Wise, Monzo, Quicken Simplifi, Revolut) з оцінками, орієнтир Origin, три механізми для MVP і один, що не спрацює
- [research/notes/05-benchmark.html](./research/notes/05-benchmark.html) — HTML-версія 05-benchmark.md для сайту: https://allagrinina88.github.io/ahead/research/notes/05-benchmark.html
- [research/notes/06-patterns.md](./research/notes/06-patterns.md) — п'ять UX-патернів для ключової задачі (прогноз на home, чат з Generative UI, майстер життєвої події, слайдери «а що якщо», ручний конструктор бюджету) + рекомендація: найкращий, другий за умови, непідходящий
- [research/notes/06-patterns.html](./research/notes/06-patterns.html) — HTML-версія 06-patterns.md для сайту: https://allagrinina88.github.io/ahead/research/notes/06-patterns.html
