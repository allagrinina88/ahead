# Порівняльна матриця 5 конкурентів — Ahead

**Дата перевірки:** 2026-12-09 (усі сторінки, App Store, Mobbin і скріни — цього дня).
**Вхід:** список і групи з [03-competitors.md](./03-competitors.md). Нового пошуку конкурентів не робили.
**Метод:** живі публічні сторінки (лендінги, feature-сторінки, help center), App Store, Mobbin (iOS), скріни через Playwright у [`../screens/`](../screens/). У кабінети за логіном не заходили.
**Власні скріни:** тека `research/screens/own/` відсутня, тому цей крок пропущено.

**Задача Ahead, через яку дивимось на всіх:** «Чи можу я собі це дозволити?» і «Що буде з моїми фінансами, якщо…». Мета: ухвалити життєве рішення з фінансовою впевненістю.

**Позначки в клітинках:** `[скрін]` — файл у `research/screens/`; `[Mobbin]` — конкретний екран або флоу в Mobbin; `[сторінка]` / `[help]` / `[App Store]` — URL конкретної сторінки. «Доступ обмежений» означає, що екрана не видно без логіну і його немає в Mobbin, App Store чи відео.

---

## Матриця

| Вісь (прив'язка до Ahead) | PocketSmith (ХАРД) | Cleo (ХАРД) | Monzo (СОФТ) | monobank (СОФТ) | Origin (АСПІРАЦІЙНІ) |
|---|---|---|---|---|---|
| **1. Перший екран.** Що людина бачить першим: home після входу або лендінг, якщо продукт закритий | **Лендінг, бо кабінет закритий.** Hero з донатом витрат «£7,690.76 this month» і заголовком «Manage your money like a household CFO» [скрін](../screens/pocketsmith-landing-390.png). Home після входу: **доступ обмежений**. Help описує Dashboard з віджетами (net worth, accounts, transactions, Earning & spending), але не каже, що це екран після входу [help](https://learn.pocketsmith.com/article/1485-the-customizable-dashboard-widgets) | **Home у застосунку (US-версія, Mobbin):** таб Chat зі стрічкою карток «Today's money insights», серед них «Can you afford that thing?» і «Upcoming bills», а внизу поле вводу чату [Mobbin](https://mobbin.com/screens/ff53c9f7-e887-403c-aa36-d0dcc5824af3). **UK-версія (2026):** лендінг з мокапом чату «I'm back 👋 miss me?», «Ask me anything…» і табами Spend / Plan / Ask Cleo / Incoming [скрін](../screens/cleo-uk-landing-390.png) | **Home у застосунку:** картка рахунку з балансом, Activity (останні операції), Pots і таббар Home / Trends / Extra / Payments / Help [Mobbin](https://mobbin.com/screens/f8295bc6-41ee-463f-987c-4cec448c6fea). Підключений зовнішній банк (Barclays) показано як окрему картку [Mobbin](https://mobbin.com/screens/f5c5680b-88b8-4289-b068-100b3484222d) | **Лендінг з мокапом home.** Видно баланс «72 356 ₴», картку, кнопки переказів і список «Операції». Вгорі справа є іконка графіка, через яку відкривається «Статистика» [скрін](../screens/monobank-landing-390.png). Сам застосунок: **доступ обмежений**, у Mobbin екранів monobank не знайдено | **Home у застосунку:** картка Net worth з графіком і періодами 1W / 1M / 3M / YTD / ALL, Assets / Liabilities, нижче «Spent this month» [Mobbin](https://mobbin.com/screens/09711712-6da5-4322-8ea9-fc276c1e8987). Публічна сторінка: hero «Forecast your future» з полем питання «If I have a second kid can I st…» [скрін](../screens/origin-forecasting-hero-390.png) |
| **2. Ключова задача: «Чи можу я собі це дозволити / що буде з грошима далі».** Як вона проходить (кроки) | 1) Додати бюджети й регулярні платежі в календар. 2) Подивитись прогнозний баланс на потрібну дату (hover на графіку). 3) Для «а що якщо» створити secondary scenario (Manage → Add scenario), додати в нього бюджет, напр. покупку авто, і ввімкнути його на Calendar [help: scenarios](https://learn.pocketsmith.com/article/1248-everything-you-need-to-know-about-scenarios-in-pocketsmith) · [help: calendar](https://learn.pocketsmith.com/article/1246-using-the-calendar-and-forecast-graph) · [скрін](../screens/pocketsmith-forecast-graph-1440.png). Сам екран сценаріїв: **доступ обмежений** | 1) Тап на картку «Can you afford that thing?» у стрічці. 2) Cleo в чаті: «visualize that thing you wanna buy… How much does that cost, roughly?» 3) Ввести суму. 4) Відповідь з розрахунком від поточного балансу й денних витрат [Mobbin: екран](https://mobbin.com/screens/ff53c9f7-e887-403c-aa36-d0dcc5824af3) · [Mobbin: флоу «Chatting with Cleo»](https://mobbin.com/flows/a09b9e45-7fa7-4db2-b0b8-d7f4f1ff4ee8?tab=screens). Горизонт: лише найближчі дні або місяць. Чи є цей флоу в UK-версії: **не підтверджено** | 1) Відкрити Trends → Balance. 2) Подивитись «left to spend»: поточний баланс мінус заплановані платежі до зарплати. Приклад Monzo: £600 − £150 council tax = «£450 left to spend» [блог](https://monzo.com/blog/balance-in-trends) · [скрін](../screens/monzo-blog-balance-in-trends-390.png) · [help](https://monzo.com/help/budgeting-overdrafts-savings/trends-spending-and-balance-web). 3) Targets: «Your average monthly spending is £1,373» за 12 міс. з кнопкою «Doesn't look right?» [Mobbin](https://mobbin.com/screens/e0ee1ad7-d20c-4667-89d4-0fc184537e39) | Окремого флоу «чи можу я дозволити» немає. 1) «Статистика» у верхньому правому куті. 2) Вибрати картку. 3) Свайпом перемикати витрати / заощадження / перекази / надходження, періоди день / тиждень / місяць ([rates.fm](https://rates.fm/ua-uk/banks/monobank-statistika-ta-analitika/), стороння стаття, оновл. 08.07.2025). Прогнозу в статті немає. Екран статистики: **доступ обмежений** | 1) Поставити питання природною мовою: «Can I buy a house next year?» 2) AI відповідає текстом: «You can afford… but it will reduce your financial cushion». 3) Таблиця «Key forecast changes» Baseline → Changed (Net worth, % Success, Cash flow) [скрін](../screens/origin-forecasting-questions-to-plans-1440.png). 4) Додати milestone: зміна роботи, житло, шлюб, пенсія [скрін](../screens/origin-forecasting-milestones-390.png) · [сторінка](https://useorigin.com/products/forecasting). Сам екран Forecasting у застосунку: **доступ обмежений**, у Mobbin не знайдено |
| **3. «Майбутнє»: чи видно його одразу** | **Частково.** Прогноз є ядром продукту: щоденний баланс «up to 60 years in the future» [скрін](../screens/pocketsmith-forecast-feature-390.png), горизонт залежить від тарифу (Free 6 міс. … Fortune 60 р.) [pricing](https://my.pocketsmith.com/plans). Але живе він у Calendar, а не на першому екрані. Чи є прогноз на Dashboard: **не підтверджено** | **Частково.** На home майбутнє — це лише «Upcoming bills» і кнопка-питання «Can you afford…» [Mobbin](https://mobbin.com/screens/ff53c9f7-e887-403c-aa36-d0dcc5824af3). Таб Budget показує «$1,274.87 until $1,463» і «$115.90 per day», тобто прогноз до кінця місяця [Mobbin: флоу Budget](https://mobbin.com/flows/96881008-320d-4c75-9853-be143e66602c?tab=screens). Довгого горизонту немає | **Ні.** На home лише баланс і минулі операції [Mobbin](https://mobbin.com/screens/f8295bc6-41ee-463f-987c-4cec448c6fea). Майбутнє (left to spend до зарплати) є тільки в Trends → Balance, а горизонт обмежено поточним місяцем [блог](https://monzo.com/blog/balance-in-trends). Максимальний горизонт Monzo не вказує [help](https://monzo.com/help/budgeting-overdrafts-savings/trends-spending-and-balance-web) | **Ні.** На home баланс і операції [скрін](../screens/monobank-landing-390.png), «Статистика» дивиться в минуле ([rates.fm](https://rates.fm/ua-uk/banks/monobank-statistika-ta-analitika/)). Єдиний погляд уперед — прогрес Банки до суми цілі [скрін](../screens/monobank-banka-390.png) | **Частково.** На лендінгу Forecasting майбутнє стоїть на першому екрані («Forecast your future») [скрін](../screens/origin-forecasting-hero-390.png). У застосунку home показує net worth за минулі періоди, а не прогноз [Mobbin](https://mobbin.com/screens/09711712-6da5-4322-8ea9-fc276c1e8987). AI-планування сховане в табі Advice → «Plan with AI» [Mobbin](https://mobbin.com/screens/832fce28-45ca-4574-902f-bbd9b3869fb4) |
| **4. Як задача завершується:** відповідь, рішення, дія, дисклеймер | **Відповідь — число й колір.** Прогнозний баланс на дату (синій = плюс, помаранчевий = мінус) [help](https://learn.pocketsmith.com/article/1246-using-the-calendar-and-forecast-graph). **Дія:** сценарій лишається збереженим, його можна вмикати й вимикати або прибрати в «Unused scenarios» [help](https://learn.pocketsmith.com/article/1248-everything-you-need-to-know-about-scenarios-in-pocketsmith). Явного дисклеймера на feature-сторінці немає [скрін](../screens/pocketsmith-forecast-feature-390.png) | **Відповідь-вердикт:** «You're good for $20.00. Onwards and upwards 💕» з кнопкою «Set income». Це дія для уточнення моделі, а не план [Mobbin: флоу](https://mobbin.com/flows/a09b9e45-7fa7-4db2-b0b8-d7f4f1ff4ee8?tab=screens). Дисклеймера на цьому екрані немає. Тон місцями з осудом (Roast mode: «I'm excited to see how creatively you waste it 🔥») [Mobbin](https://mobbin.com/screens/f3ed9a16-b926-45d9-b6fc-eecda7f863b5) | **Відповідь:** «£X left to spend». **Дія:** поставити ціль витрат (Target), напр. «Your spending target is £800… you've got £160.67 left to spend this month. Good luck!» [Mobbin](https://mobbin.com/screens/da1002f2-1a0b-49f2-acef-69f838ae1b53). Дисклеймер про те, що це оцінка: «an estimate… based on any upcoming payments» [help](https://monzo.com/help/budgeting-overdrafts-savings/trends-spending-and-balance-web) | **Відповіді на «чи можу» немає.** Найближча дія: створити Банку, тобто вказати назву й суму, налаштувати автовідрахування чи округлення і стежити за прогресом [скрін](../screens/monobank-banka-390.png) · [сторінка](https://monobank.ua/banka). Дисклеймера про прогноз немає, бо немає прогнозу | **Відповідь + рішення + дія.** Текстова відповідь, таблиця «було / стало» [скрін](../screens/origin-forecasting-questions-to-plans-1440.png), далі «Plan your next move: …recommendations you can apply to your plan in seconds» [сторінка](https://useorigin.com/products/forecasting). **Дисклеймер** у FAQ: «not guarantees… not a substitute for personalized advice from a financial planner» [сторінка](https://useorigin.com/products/forecasting) |
| **5. Мова інтерфейсу.** Є EN? Є українська? | Лише **EN**: «only available in English», радять перекладач браузера [help](https://learn.pocketsmith.com/other/6a6X8SseDAzhPYAS7TAoGD/using-pocketsmith-in-different-languages/6a6X8SseDDfrALCSMyX4hw). iOS Sidekick: Languages = English [App Store UK](https://apps.apple.com/gb/app/pocketsmith-sidekick/id1159515083). Української **немає** | Лише **EN**: Languages = English [App Store UK](https://apps.apple.com/gb/app/cleo-ai-manage-your-money/id1447274646). Української **немає** | **EN, IT, ES** [App Store UK](https://apps.apple.com/gb/app/monzo-bank-mobile-banking/id1052238659). Української **немає** | **UK + EN** [App Store UA](https://apps.apple.com/ua/app/monobank/id1287005205). Сайт має перемикач «Укр / Eng» [скрін](../screens/monobank-landing-390.png). Українська **є** (основна мова) | Лише **EN**: Languages = English [App Store US](https://apps.apple.com/us/app/origin-ai-budget-and-track/id1637693312). Української **немає** |
| *Службове: відкрито без логіну / доступ обмежений* | Відкрито: лендінг, feature-сторінки, pricing, Learn Center. Обмежено: Dashboard, Calendar, сценарії в продукті | Відкрито: UK-лендінг, App Store, Mobbin (US-версія). Обмежено: UK-застосунок, UK-ціни на сайті | Відкрито: help, блог, App Store, Mobbin. Обмежено: нічого критичного для осей | Відкрито: лендінг, сторінка Банки, App Store. Обмежено: застосунок і особиста «Статистика»; у Mobbin екранів немає | Відкрито: /products/forecasting, App Store, Mobbin (home, Advice, budget). Обмежено: екран Forecasting у застосунку |

### Цифри з джерелами (перевірено 2026-12-09)

| Компанія | Рейтинг App Store | Ціна | Горизонт прогнозу |
|---|---|---|---|
| PocketSmith | 3.5 / 19 оцінок (Sidekick, UK) [App Store](https://apps.apple.com/gb/app/pocketsmith-sidekick/id1159515083) | Free; Foundation £9.99, Flourish £16.66, Fortune £26.66 на міс. при річній оплаті (помісячно £14.95 / £24.95 / £39.95) [pricing](https://my.pocketsmith.com/plans) | Free 6 міс., Foundation 10 р., Flourish 30 р., Fortune 60 р. [pricing](https://my.pocketsmith.com/plans); щоденно перші 3 міс., далі щотижня [help](https://learn.pocketsmith.com/article/1246-using-the-calendar-and-forecast-graph) |
| Cleo | 4.5 / 3.4k (UK) [App Store](https://apps.apple.com/gb/app/cleo-ai-manage-your-money/id1447274646) | Cleo Pro £12.99/міс. (для Early Income, за legal-розділом App Store) [App Store](https://apps.apple.com/gb/app/cleo-ai-manage-your-money/id1447274646) | Явного горизонту немає; у Budget — до кінця місяця [Mobbin](https://mobbin.com/flows/96881008-320d-4c75-9853-be143e66602c?tab=screens) |
| Monzo | 4.9 / 377k (UK) [App Store](https://apps.apple.com/gb/app/monzo-bank-mobile-banking/id1052238659) | Plus £5/міс., Premium £15/міс. (за блогом 16.08.2022, актуальність **не підтверджено**) [блог](https://monzo.com/blog/balance-in-trends) | **Не підтверджено**; за описом — до наступної зарплати [блог](https://monzo.com/blog/balance-in-trends) |
| monobank | 4.9 / 985k (UA) [App Store](https://apps.apple.com/ua/app/monobank/id1287005205) | — (банк, не аналітика) | Прогнозу немає |
| Origin | 4.6 / 4.1K (US) [App Store](https://apps.apple.com/us/app/origin-ai-budget-and-track/id1637693312) | Forecasting «included with every Origin membership»; ціна membership **не підтверджено** [сторінка](https://useorigin.com/products/forecasting) | **Не підтверджено** (є net worth, cash flow, retirement і «probability of success») [сторінка](https://useorigin.com/products/forecasting) |

### Голос користувачів (App Store, 2–3 на компанію)

- **PocketSmith Sidekick (UK):** «App lets down a good product» (Marklith, 23/01/2020); «Very good tool but it takes a lot of time to get used to it» (Totankamoun, 22/05/2024) [App Store](https://apps.apple.com/gb/app/pocketsmith-sidekick/id1159515083). Вебпродукт хвалять, а мобільний застосунок — ні.
- **Cleo (UK):** «Much easier to set up now» (Mr. Meowy Meow, 16/10/2021); «Avoid at all cost — terrible customer support» (pawel23S); «Please fix the bugs!» (ellesabellsa, 25/09/2020) [App Store](https://apps.apple.com/gb/app/cleo-ai-manage-your-money/id1447274646).
- **Monzo (UK):** «Absolutely LOVE Monzo» (RealMollyy, 14/08/2024); «Unreliable» (Christopher-1984, 07/11/2020) [App Store](https://apps.apple.com/gb/app/monzo-bank-mobile-banking/id1052238659).
- **monobank (UA):** «Not bad BUT… The design and appearance is great» (u n i k o r n, 21/08/2024); «Great app!!» (eat.sleep.do.math, 14/02/2019) [App Store](https://apps.apple.com/ua/app/monobank/id1287005205).
- **Origin (US):** «Not quite there… financial planning… is very bare bones» (Nexxinus, 13/10/2025); «Finally a personal finances app I'll actually use» (Bax4191, 25/07/2024) [App Store](https://apps.apple.com/us/app/origin-ai-budget-and-track/id1637693312). Один відгук прямо каже «The forecasting tool is bare bones» (за витягом з тієї ж сторінки).

---

## Чому взяли

**PocketSmith — ХАРД.** Серед доступних у UK продуктів лише він має прогноз балансу на місяці й роки, мультивалютність і what-if сценарії на рівні рахунку. Майже все відкрито без логіну: feature-сторінки, pricing, Learn Center. Сильний референс для «прогнозу на 3/6/12/24 міс.» і прив'язки горизонту до тарифу (freemium). Мінус: прогноз лежить у Calendar, а не на першому екрані, і в ньому багато ручної роботи (бюджети вносяться руками).

**Cleo — ХАРД.** AI-чат поверх банківських даних. Флоу «Can you afford that thing?» майже дослівно повторює наше «Чи можу я собі це дозволити?» і є в Mobbin. У лютому 2026 Cleo перезапустилась у UK. Корисний і як **контрприклад тону**: Roast mode з осудом суперечить нашому «спокійно, без осуду».

**Monzo — СОФТ.** Еталон UK-банкінгу для питання «куди йдуть гроші». Trends → Balance показує простий короткий прогноз «left to spend», а онбординг Targets показує AI-оцінку з кнопкою «Doesn't look right?». Це наш основний ринок і банк MVP, тож його патерни користувачі вже знають.

**monobank — СОФТ.** Еталон банкінгу в Україні, другий ринок Ahead і банк MVP. Це єдиний із п'яти з українською мовою інтерфейсу, тому він дає вісь локалізації та мікрокопі. Прогнозу немає: майбутнє в ньому представлене лише Банкою з ціллю.

**Origin — АСПІРАЦІЙНІ.** Найближчий до концепції Ahead: питання природною мовою про майбутнє, life milestones, таблиця «Baseline → Changed», probability of success, редаговані припущення й дисклеймер. Ринок лише US і мова лише EN, тож це референс для патерну, а не прямий конкурент.

---

## Три спільні патерни ринку

### 1. Перший екран дивиться в минуле, а майбутнє сховане на другому рівні
**Хто:** Monzo (home = баланс + Activity, майбутнє лише в Trends → Balance) [Mobbin](https://mobbin.com/screens/f8295bc6-41ee-463f-987c-4cec448c6fea) · [блог](https://monzo.com/blog/balance-in-trends); monobank (баланс + операції, Статистика за минулі періоди) [скрін](../screens/monobank-landing-390.png); Origin (home = net worth 1W…ALL, прогноз у Advice / Forecasting) [Mobbin](https://mobbin.com/screens/09711712-6da5-4322-8ea9-fc276c1e8987) · [Mobbin](https://mobbin.com/screens/832fce28-45ca-4574-902f-bbd9b3869fb4); PocketSmith (прогноз у Calendar, а не на першому екрані) [help](https://learn.pocketsmith.com/article/1246-using-the-calendar-and-forecast-graph). Так роблять 4 з 5.
**Для Ahead:** наша ключова відмінність — «показуємо майбутнє», тож прогноз балансу треба ставити прямо на перший екран, і тут є вільна ніша.

### 2. «Чи можу я собі це дозволити» = поточний баланс мінус заплановане
**Хто:** Monzo «£600 − £150 = £450 left to spend» [блог](https://monzo.com/blog/balance-in-trends); Cleo «balance… $58.96, spending $9.05 per day → You're good for $20.00» [Mobbin: флоу](https://mobbin.com/flows/a09b9e45-7fa7-4db2-b0b8-d7f4f1ff4ee8?tab=screens); PocketSmith Safe balance (beta: баланс мінус невитрачені бюджети) [help](https://learn.pocketsmith.com/article/55-safe-balance-what-it-does-and-how-it-works) і прогноз від поточного балансу плюс бюджети [help](https://learn.pocketsmith.com/article/1246-using-the-calendar-and-forecast-graph) · [скрін](../screens/pocketsmith-forecast-graph-1440.png). Лише Origin рахує наслідки на роки вперед (net worth, % success) [скрін](../screens/origin-forecasting-questions-to-plans-1440.png).
**Для Ahead:** коротку відповідь «так / ні на цей місяць» користувачі вже знають, тому ми маємо дати її першою, а одразу під нею показати наслідок на 3–24 місяці (Digital Twin), бо саме цього більшість не робить.

### 3. Відповідь закінчується ціллю, лімітом або налаштуванням, а не порівнянням варіантів і не прозорими припущеннями
**Хто:** Monzo — Target «£800… Good luck!» [Mobbin](https://mobbin.com/screens/da1002f2-1a0b-49f2-acef-69f838ae1b53); monobank — Банка з сумою й автовідрахуванням [скрін](../screens/monobank-banka-390.png); Cleo — «Set income» [Mobbin: флоу](https://mobbin.com/flows/a09b9e45-7fa7-4db2-b0b8-d7f4f1ff4ee8?tab=screens); PocketSmith — збережений сценарій без дисклеймера [скрін](../screens/pocketsmith-forecast-feature-390.png). Дисклеймер «не порада» і пояснення припущень є лише в Origin [сторінка](https://useorigin.com/products/forecasting).
**Для Ahead:** кожен флоу треба завершувати трьома речами: порівнянням «було / стало» (як Origin), блоком «припущення · джерела · дата» і дисклеймером «це не фінансова порада», а вже потім дією (зберегти сценарій чи ціль).

## Три відмінності

### 1. Горизонт «майбутнього»: від нуля до 60 років
**У чому відмінність:** п'ятеро по-різному розуміють, наскільки далеко дивитися вперед.
**Хто як:**
- **monobank** — прогнозу немає. «Статистика» показує минулі дні, тижні й місяці ([rates.fm](https://rates.fm/ua-uk/banks/monobank-statistika-ta-analitika/)), а вперед дивиться лише прогрес Банки до суми цілі [скрін](../screens/monobank-banka-390.png).
- **Monzo і Cleo** — до кінця місяця або до зарплати. Monzo показує «left to spend» до наступної зарплати [блог](https://monzo.com/blog/balance-in-trends) · [скрін](../screens/monzo-blog-balance-in-trends-390.png), Cleo — «$1,274.87 until $1,463» і «$115.90 per day» [Mobbin: флоу Budget](https://mobbin.com/flows/96881008-320d-4c75-9853-be143e66602c?tab=screens).
- **PocketSmith** — роки, і горизонт залежить від тарифу: Free 6 міс., Foundation 10 р., Flourish 30 р., Fortune 60 р. [pricing](https://my.pocketsmith.com/plans) · [скрін](../screens/pocketsmith-forecast-feature-390.png).
- **Origin** — довгострокові net worth, cash flow і retirement через milestones [скрін](../screens/origin-forecasting-milestones-390.png) · [сторінка](https://useorigin.com/products/forecasting). Горизонт у роках не вказано.

**Для Ahead:** наші 3–24 місяці лежать між «до зарплати» і «до пенсії», тому горизонт треба назвати явно й пояснити, чому саме він (це горизонт життєвих рішень: переїзд, дитина, робота).

### 2. Вхід у «а що якщо»: розмова чи налаштування екранів
**У чому відмінність:** одні ставлять питання в чаті, інші збирають сценарій вручну з бюджетів і налаштувань.
**Хто як:**
- **Через чат:** Cleo — картка «Can you afford that thing?», після неї діалог і введення суми [Mobbin](https://mobbin.com/screens/ff53c9f7-e887-403c-aa36-d0dcc5824af3). Origin — питання природною мовою «Can I buy a house next year?», відповідь текстом і таблиця «Key forecast changes» [скрін](../screens/origin-forecasting-questions-to-plans-1440.png).
- **Через екрани:** PocketSmith — Manage → Add scenario, бюджети вручну, потім перемикач сценарію на Calendar [help](https://learn.pocketsmith.com/article/1248-everything-you-need-to-know-about-scenarios-in-pocketsmith). Monzo — вкладка Trends → Balance / Targets [Mobbin](https://mobbin.com/screens/da1002f2-1a0b-49f2-acef-69f838ae1b53). У monobank сценаріїв немає взагалі.

**Для Ahead:** Generative UI може поєднати обидва підходи: питання задається в чаті, а відповідь приходить як екран зі слайдерами, який можна зберегти як сценарій.

### 3. Мова й ринок: локалізований лише один із п'яти
**У чому відмінність:** четверо працюють лише англійською (Monzo ще італійською й іспанською). Українська є тільки в банку, який не прогнозує.
**Хто як:**
- **PocketSmith** — «only available in English», радять перекладач браузера [help](https://learn.pocketsmith.com/other/6a6X8SseDAzhPYAS7TAoGD/using-pocketsmith-in-different-languages/6a6X8SseDDfrALCSMyX4hw). Мультивалютність є на всіх планах [pricing](https://my.pocketsmith.com/plans).
- **Cleo** — лише English [App Store UK](https://apps.apple.com/gb/app/cleo-ai-manage-your-money/id1447274646).
- **Origin** — лише English і US-лістинг [App Store US](https://apps.apple.com/us/app/origin-ai-budget-and-track/id1637693312).
- **Monzo** — English, Italian, Spanish [App Store UK](https://apps.apple.com/gb/app/monzo-bank-mobile-banking/id1052238659).
- **monobank** — українська + English, на сайті перемикач «Укр / Eng» [App Store UA](https://apps.apple.com/ua/app/monobank/id1287005205) · [скрін](../screens/monobank-landing-390.png).

**Для Ahead:** EN + UK з прогнозом і порівнянням UK / Україна / Іспанія не закриває ніхто з п'яти, тож локалізація для нас — конкурентна перевага, а не лише вимога брифу.

## Три відкриті питання до PM

### 1. Що Ahead показує на першому екрані після завантаження виписок?
**Чому виникло:** 4 з 5 конкурентів показують першим екраном минуле (патерн ринку 1; рядки матриці «Перший екран» і «Майбутнє»). Origin виносить прогноз на перший екран лише на лендінгу [скрін](../screens/origin-forecasting-hero-390.png), а в застосунку home показує net worth [Mobbin](https://mobbin.com/screens/09711712-6da5-4322-8ea9-fc276c1e8987). Матриця показує, що ніша є, але не каже, чи готова до неї наша персона.
**Варіанти:**
- **A.** Прогноз балансу на 3–24 міс. як головний блок, а «куди йдуть гроші» нижче.
- **B.** Звичний банківський home (баланс, витрати за категоріями) плюс помітна картка «Твій прогноз» (компроміс зі звичкою Monzo і monobank).
- **C.** Поле питання «Що буде, якщо…» як головний вхід, поруч короткий прогноз (як hero Origin).

### 2. Наскільки далекий горизонт прогнозу дати у freemium?
**Чому виникло:** PocketSmith обмежує горизонт тарифом (Free — 6 міс.) [pricing](https://my.pocketsmith.com/plans). Origin не робить Forecasting окремою платною опцією: «included with every Origin membership» [сторінка](https://useorigin.com/products/forecasting). Бриф Ahead обмежує free лише кількістю банків (5) і сценаріїв (3), а про горизонт нічого не каже (відмінність 1).
**Варіанти:**
- **A.** Увесь горизонт 3–24 міс. безкоштовно, а ліміт лише на сценарії й банки, як у брифі.
- **B.** Безкоштовно 3–6 міс., а 12–24 міс. — у Premium (модель PocketSmith).
- **C.** Увесь горизонт безкоштовно, але порівняння країн і довгі сценарії — у Premium.

### 3. Як подавати невизначеність прогнозу?
**Чому виникло:** конкуренти показують точність по-різному:
- **PocketSmith** — одне точне число «accurate to the day» [скрін](../screens/pocketsmith-forecast-feature-390.png) · [скрін](../screens/pocketsmith-forecast-graph-1440.png).
- **Cleo** — вердикт без застережень «You're good for $20.00» [Mobbin: флоу](https://mobbin.com/flows/a09b9e45-7fa7-4db2-b0b8-d7f4f1ff4ee8?tab=screens).
- **Origin** — «% Success 84% → 75%» і FAQ «not guarantees» [скрін](../screens/origin-forecasting-questions-to-plans-1440.png) · [сторінка](https://useorigin.com/products/forecasting).

Бриф вимагає показувати прозорі припущення і дисклеймер, але не визначає форму (патерн ринку 3).
**Варіанти:**
- **A.** Одна лінія прогнозу і поруч блок «припущення · джерела · дата».
- **B.** Коридор (оптимістичний / базовий / песимістичний сценарій) з тим самим блоком припущень.
- **C.** Імовірність досягнення цілі, як % Success в Origin. Це потребує моделювання на зразок Monte Carlo, і його треба окремо оцінити для MVP.

---

## Не підтверджено / доступ обмежений

- **PocketSmith:** екран після входу (Dashboard чи інший); чи є прогноз на Dashboard; UI сценаріїв у продукті — **доступ обмежений**. На сторінці pricing не вказано ліміт кількості сценаріїв.
- **Cleo:** чи є флоу «Can you afford that thing?» в UK-версії 2026 (Mobbin показує US-версію в $); ціни UK на сайті (App Store вказує лише Cleo Pro £12.99 для Early Income); точний `mobbin_url` екрана з відповіддю «You're good for $20.00» — цитовано флоу. UK-застосунок — **доступ обмежений**.
- **Monzo:** максимальний горизонт Balance у Trends; чинні ціни Plus/Premium (джерело — блог 2022 р.).
- **monobank:** особиста «Статистика» в застосунку — **доступ обмежений**, на офіційному сайті немає публічної інструкції (кроки взято зі сторонньої статті rates.fm). У Mobbin екранів monobank не знайдено. Прогнозу витрат чи балансу в джерелах немає.
- **Origin:** екран Forecasting у застосунку — **доступ обмежений** (у Mobbin не знайдено, на сайті лише мокапи); ціна membership; горизонт прогнозу в роках. Чи доступний продукт у UK — не перевірялось (App Store-лістинг US).
- **Відео** (YouTube з таймкодами) не використовувались. Усі UI-твердження спираються на скріни, Mobbin або сторінки.

## Зняті скріни (`research/screens/`)

| Файл | Що на ньому | Джерело |
|---|---|---|
| [pocketsmith-landing-390.png](../screens/pocketsmith-landing-390.png) | Перший екран лендінгу | https://www.pocketsmith.com/ |
| [pocketsmith-budgets-planning-feature-390.png](../screens/pocketsmith-budgets-planning-feature-390.png) | Hero feature-сторінки «Budget and plan…» | https://www.pocketsmith.com/features/budgets-and-planning/ |
| [pocketsmith-forecast-feature-390.png](../screens/pocketsmith-forecast-feature-390.png) | Блок «Daily cashflow projections… up to 60 years» | те саме |
| [pocketsmith-forecast-graph-1440.png](../screens/pocketsmith-forecast-graph-1440.png) | Мокап графіка прогнозу «Forecast: $476,096.31» | те саме |
| [cleo-uk-landing-390.png](../screens/cleo-uk-landing-390.png) | UK-лендінг з мокапом чат-home | https://web.meetcleo.com/uk |
| [monzo-blog-balance-in-trends-390.png](../screens/monzo-blog-balance-in-trends-390.png) | Блог про Balance in Trends | https://monzo.com/blog/balance-in-trends |
| [monzo-help-trends-390.png](../screens/monzo-help-trends-390.png) | Help: Spending, Balance and Targets | https://monzo.com/help/budgeting-overdrafts-savings/trends-spending-and-balance-web |
| [monobank-landing-390.png](../screens/monobank-landing-390.png) | Лендінг з мокапом home застосунку | https://monobank.ua/ |
| [monobank-banka-390.png](../screens/monobank-banka-390.png) | Сторінка «Банка» | https://monobank.ua/banka |
| [origin-forecasting-hero-390.png](../screens/origin-forecasting-hero-390.png) | Hero «Forecast your future» з полем питання | https://useorigin.com/products/forecasting |
| [origin-forecasting-milestones-390.png](../screens/origin-forecasting-milestones-390.png) | «Plan for life's moments» (milestones) | те саме |
| [origin-forecasting-questions-to-plans-1440.png](../screens/origin-forecasting-questions-to-plans-1440.png) | Чат «Can I buy a house next year?» + «Key forecast changes» | те саме |
