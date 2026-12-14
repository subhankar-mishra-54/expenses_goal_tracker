# 💸 Expense & Goal Tracker

A mobile-first, multi-user personal finance and budget tracking web application built with Vanilla JavaScript, Supabase (PostgreSQL + Auth + Row Level Security), and Chart.js.

🔗 **Live Demo:** [expensesgoaltracker.vercel.app](https://expensesgoaltracker.vercel.app)

---

## ✨ Key Features

- **Multi-User Authentication & Data Isolation:** Email/password sign-up and login powered by Supabase Auth, with PostgreSQL **Row Level Security (RLS)** ensuring users can only read, edit, or delete their own records.
- **Full CRUD Operations:** Create, read, inline-edit, and delete expenses in real time without page reloads.
- **Dynamic Monthly Budget Bar:** Tracks total spending against a customizable monthly limit, shifting progress bar colors dynamically from green to amber (>80%) to red when over budget.
- **Category Filtering & Visual Analytics:** Filter transactions by category (*Food & Nutrition*, *Travel*, *Gear & Fitness*, *Bills & Essentials*) alongside an interactive **Chart.js** doughnut chart breakdown.
- **One-Click CSV Export:** Generates and downloads a formatted `.csv` report directly in the browser for spreadsheet analysis.

---

## 🛠️ Tech Stack

- **Frontend:** HTML5, CSS3 (Responsive Dark UI), Vanilla JavaScript (ES6+)
- **Backend & Database:** Supabase (PostgreSQL, Auth, Row Level Security)
- **Data Visualization:** Chart.js (via CDN)
- **Deployment & CI/CD:** GitHub & Vercel (auto-deploys on push to `main`)

---

## 📸 Screenshots

| Create Account / Auth | Dashboard & Analytics | Expense Management |
| :---: | :---: | :---: |
| <img width="220" alt="Auth Screen" src="[https://github.com/user-attachments/assets/3fd2abdf-f82a-4ebc-b502-563f5dde76c6](https://github.com/user-attachments/assets/3fd2abdf-f82a-4ebc-b502-563f5dde76c6)" /> | <img width="220" alt="Dashboard" src="[https://github.com/user-attachments/assets/d98b2dab-8713-4c37-bada-2cb93e5a8f9a](https://github.com/user-attachments/assets/d98b2dab-8713-4c37-bada-2cb93e5a8f9a)" /> | <img width="220" alt="Expense List" src="[https://github.com/user-attachments/assets/db623df8-6d93-408b-b589-82b195afdfa1](https://github.com/user-attachments/assets/db623df8-6d93-408b-b589-82b195afdfa1)" /> |


---

## 🗄️ Database Schema (`expenses` table)

| Column | Type | Default / Constraint |
| :--- | :--- | :--- |
| `id` | `int8` | Primary Key (Auto-increment) |
| `created_at` | `timestamptz` | `now()` |
| `user_id` | `uuid` | `auth.uid()` (Foreign key to `auth.users`) |
| `title` | `text` | Expense description |
| `amount` | `numeric` | Expense amount in INR |
| `category` | `text` | `'General'` |

---

## 🚀 Run Locally

1. Clone the repository:
   ```bash
   git clone [https://github.com/subhankar-mishra-54/expenses_goal_tracker.git](https://github.com/subhankar-mishra-54/expenses_goal_tracker.git)
   ```
2. Add your Supabase credentials inside `config.js`:
   ```javascript
      const SUPABASE_URL = "https://adgnocelnbxkishqujaw.supabase.co";
         const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFkZ25vY2VsbmJ4a2lzaHF1amF3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcxNDE3NzcsImV4cCI6MjExMjcxNzc3N30.6gkCNoT7pL25orT_YpEYCySnRFayhW57Bbhz7mtXFh8";
            ```


