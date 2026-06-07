# HittingBallGame - בול פגיעה / Bulls and Cows

---
## 🇺🇸 אנגלית (English)

This project is a web-based implementation of the classic logical mind game **"Bulls and Cows"** (known in Hebrew as *"Bull Pge'ah"*), built using the **Angular** framework (version 20.1.3).

The application features a modern component-driven architecture and leverages advanced reactive state management utilizing Angular's reactive primitives like `Signal`.

### 🎲 Gameplay & Rules
The objective of the game is to decode a secret combination consisting of **4 distinct colors** randomly selected by the system.

On each turn, the player submits a guess of 4 colors. The system then evaluates the guess and provides feedback using specialized scoring markers:
- **Bull (🐂):** A color chosen by the player exists in the secret code and is placed in its **exact correct position**.
- **Cow (🐄):** A color chosen by the player exists in the secret code, but it is currently in the **wrong position**.

The game continues until the player correctly deduces all 4 positions (achieving 4 Bulls), resulting in a victory.

### 🧠 Underlying Game Logic & Implementation
The core algorithmic logic and state management are orchestrated inside the `GameService`:
- **Data Representation & Models (`guess-model.ts`):** The application defines concrete Enums to represent the game attributes using native emojis. The `guessModel` tracks an array of 4 chosen colors and the respective marks arrays yielded upon verification.
- **Initialization & Code Generation (`startGame`):** When a new round is initiated, the system wipes out preceding guess records and generates a fresh secret code by picking 4 pseudo-random values from the available color pool to assemble the target `code` array.
- **Feedback Processing Algorithmic Strategy (`calcMark`):** Every time a player commits a guess, the checking method traverses across all 4 index items:
  - **Evaluating Bulls:** It validates if the color at a particular index precisely corresponds to the target index in the secret code (`guess.colors[i] === this.code[i]`). If true, a **Bull** (🐂) marker is added.
  - **Evaluating Cows:** If there is a positional mismatch, it determines whether that guessed item exists globally within the secret array (`this.code.includes(...)`). If present, a **Cow** (🐄) marker is added.
- **Win Conditions (`win`):** Following full evaluation, the script evaluates if the resulting array contains exactly 4 markers and if every single entry matches the **Bull** (🐂) marker. Upon verification, a winning prompt appears, and the board initializes a new session automatically.

### 🛠️ Main Application Components
- **`Game` Component:** The orchestrating container that governs game life cycle phases, instantiates the match during `ngOnInit`, and handles the visual intro flow.
- **`AddGuess` Component:** The user interface layout where players tap to sequence color configurations and submit their current guess configuration.
- **`Memory` Component:** The historic data-table log that showcases a list of prior guesses alongside corresponding scoring flags, helping players formulate strategic deductions.

### 🚀 Local Development Setup & Execution
1. **Install Dependencies:**
    npm install

2. **Start Development Server:**
    npm start

Once the server initializes successfully, access the dashboard at: `http://localhost:4200/`.

---

## 🇮🇱 עברית (Hebrew)

פרויקט זה הוא אפליקציית ווב של משחק החשיבה וההיגיון הקלאסי **"בול פגיעה"** (Bulls and Cows), שנבנתה באמצעות פלטפורמת **Angular** (גרסה 20.1.3).

האפליקציה מבוססת על ארכיטקטורת רכיבים מתקדמת ומנוהלת באמצעות הפיצ'רים החדשים של Angular, כולל שימוש ב-`Signal` לניהול סטייט ריאקטיבי יעיל ומהיר.

### 🎲 אופן המשחק והחוקים
מטרת המשחק היא לנחש קוד סודי המורכב מסדרה של **4 צבעים** שנבחרו באקראי על ידי המערכת.

בכל שלב, השחקן מציע ניחוש של 4 צבעים, והמערכת מעניקה לו משוב (ציונים) בצורת סימונים מיוחדים:
- **בול (🐂):** צבע שנמצא בניחוש והוא במיקום המדויק והנכון שלו בקוד הסודי.
- **פרה (🐄):** צבע שנמצא בניחוש וקיים בקוד הסודי, אך הוא ממוקם במיקום שגוי.

המשחק נמשך עד שהשחקן מצליח לפגוע במיקום המדויק של כל 4 הצבעים (4 בולים) ומנצח.

### 🧠 הלוגיקה שמאחורי הקוד
הלוגיקה העסקית והאלגוריתמית המרכזית מנוהלת כולה בתוך השירות `GameService`:
- **ייצוג הנתונים ומודל המשחק (`guess-model.ts`):** המשחק משתמש ב-Enums ייעודיים לייצוג הצבעים והסימונים באמצעות אימוג'ים מובנים. מודל הניחוש (`guessModel`) שומר את מערך הצבעים והסימונים שהתקבלו עבורו.
- **אתחול המשחק והגרלת הקוד (`startGame`):** בכל הפעלה, המערכת מנקה את היסטוריית הניחושים ומגרילה קוד חדש של 4 צבעים באופן אקראי מתוך רשימת הצבעים הזמינים ומאכלסת את מערך ה-`code`.
- **חישוב המשוב והציונים (`calcMark`):** עבור כל ניחוש שהשחקן מגיש, הלוגיקה מבצעת לולאה שבודקת את התנאים הבאים על פני 4 המיקומים:
  - **בדיקת בול:** המערכת משווה בין האינדקס הנוכחי בניחוש של השחקן לאינדקס הנוכחי של הקוד הסודי (`guess.colors[i] === this.code[i]`). אם יש התאמה מלאה, מתווסף סימון **בול** (🐂).
  - **בדיקת פרה:** אם אין התאמה מלאה במיקום, המערכת בודקת האם הצבע שבחר השחקן קיים בתוך מערך הקוד המקורי (`this.code.includes(...)`). במידה וכן, מתווסף סימון **פרה** (🐄).
- **תנאי הניצחון (`win`):** בסיום חישוב המשוב, המערכת בודקת האם השחקן השיג 4 סימונים וכולם מסוג **בול** (🐂). במצב זה, מוקפצת הודעת ניצחון והמשחק מתאתחל אוטומטית עם קוד סודי חדש.

### 🛠️ רכיבים מרכזיים באפליקציה
- **`Game` (Component):** הרכיב הראשי שמנהל את מחזור החיים של המשחק, מאתחל אותו ב-`ngOnInit` ומנהל את תצוגת הפתיחה של המשחק.
- **`AddGuess` (Component):** רכיב ממשק המשתמש שמאפשר לשחקן לבחור ולהרכיב את הניחוש הבא שלו מתוך לוח הצבעים ולשלוח אותו לבדיקה.
- **`Memory` (Component):** לוח ההיסטוריה המציג רשימה מתגלגלת של כל הניחושים הקודמים של השחקן לצד סימוני הבולים והפרות שקיבל עבורם.

### 🚀 הרצה ופיתוח מקומי
1. **התקנת תלויות:**
    npm install

2. **הפעלת שרת הפיתוח:**
    npm start

לאחר מכן, פתח את הדפדפן ונווט לכתובת: `http://localhost:4200/`.


