const db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const authSection = document.getElementById("auth-section");
const appSection = document.getElementById("app-section");
const authForm = document.getElementById("auth-form");
const signupBtn = document.getElementById("signup-btn");
const logoutBtn = document.getElementById("logout-btn");
const expenseForm = document.getElementById("expense-form");
const list = document.getElementById("expense-list");
const filterSelect = document.getElementById("filter-category");
const budgetInput = document.getElementById("budget-goal");

let allExpenses = [];

// Load saved budget limit from browser storage
const savedGoal = localStorage.getItem("monthly_budget_goal");
if (savedGoal) budgetInput.value = savedGoal;

budgetInput.addEventListener("input", () => {
  localStorage.setItem("monthly_budget_goal", budgetInput.value);
    updateSummary();
    });

    filterSelect.addEventListener("change", renderExpenses);

    async function checkSession() {
      const { data: { session } } = await db.auth.getSession();
        toggleView(session);
        }

        function toggleView(session) {
          if (session) {
              authSection.classList.add("hidden");
                  appSection.classList.remove("hidden");
                      loadExpenses();
                        } else {
                            authSection.classList.remove("hidden");
                                appSection.classList.add("hidden");
                                    list.innerHTML = "";
                                      }
                                      }

                                      authForm.addEventListener("submit", async (e) => {
                                        e.preventDefault();
                                          const email = document.getElementById("email").value.trim();
                                            const password = document.getElementById("password").value;

                                              const { data, error } = await db.auth.signInWithPassword({ email, password });
                                                if (error) return alert("Login failed: " + error.message);

                                                  toggleView(data.session);
                                                  });

                                                  signupBtn.addEventListener("click", async () => {
                                                    const email = document.getElementById("email").value.trim();
                                                      const password = document.getElementById("password").value;

                                                        if (!email || password.length < 6) {
                                                            return alert("Enter a valid email and a password of at least 6 characters.");
                                                              }

                                                                const { data, error } = await db.auth.signUp({ email, password });
                                                                  if (error) return alert("Signup failed: " + error.message);

                                                                    if (data.session) toggleView(data.session);
                                                                      else alert("Account created! Now tap Log In.");
                                                                      });

                                                                      logoutBtn.addEventListener("click", async () => {
                                                                        await db.auth.signOut();
                                                                          toggleView(null);
                                                                          });

                                                                          async function loadExpenses() {
                                                                            const { data, error } = await db
                                                                                .from("expenses")
                                                                                    .select("*")
                                                                                        .order("created_at", { ascending: false });

                                                                                          if (error) return console.error("Load error:", error.message);

                                                                                            allExpenses = data;
                                                                                              updateSummary();
                                                                                                renderExpenses();
                                                                                                }

                                                                                                function updateSummary() {
                                                                                                  const total = allExpenses.reduce((sum, item) => sum + Number(item.amount), 0);
                                                                                                    const goal = Number(budgetInput.value) || 5000;
                                                                                                      const pct = Math.min((total / goal) * 100, 100);
                                                                                                        const diff = goal - total;

                                                                                                          document.getElementById("total-spent").textContent = `₹${total.toLocaleString("en-IN")}`;

                                                                                                            const fill = document.getElementById("progress-fill");
                                                                                                              fill.style.width = `${pct}%`;
                                                                                                                fill.style.background = diff < 0 ? "#ef4444" : pct > 80 ? "#f59e0b" : "#22c55e";

                                                                                                                  const status = document.getElementById("goal-status");
                                                                                                                    status.textContent =
                                                                                                                        diff >= 0
                                                                                                                              ? `₹${diff.toLocaleString("en-IN")} remaining of ₹${goal.toLocaleString("en-IN")} limit`
                                                                                                                                    : `Over budget by ₹${Math.abs(diff).toLocaleString("en-IN")}!`;
                                                                                                                                    }

                                                                                                                                    function renderExpenses() {
                                                                                                                                      const selected = filterSelect.value;
                                                                                                                                        const filtered =
                                                                                                                                            selected === "All"
                                                                                                                                                  ? allExpenses
                                                                                                                                                        : allExpenses.filter((item) => item.category === selected);

                                                                                                                                                          list.innerHTML = filtered
                                                                                                                                                              .map(
                                                                                                                                                                    (item) => `
                                                                                                                                                                          <li>
                                                                                                                                                                                  <div>
                                                                                                                                                                                            <div>${item.title} — <strong>₹${item.amount}</strong></div>
                                                                                                                                                                                                      <span class="badge">${item.category || "General"}</span>
                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                      <button onclick="deleteExpense(${item.id})">Delete</button>
                                                                                                                                                                                                                            </li>`
                                                                                                                                                                                                                                )
                                                                                                                                                                                                                                    .join("");
                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                    expenseForm.addEventListener("submit", async (e) => {
                                                                                                                                                                                                                                      e.preventDefault();
                                                                                                                                                                                                                                        const title = document.getElementById("title").value.trim();
                                                                                                                                                                                                                                          const amount = parseFloat(document.getElementById("amount").value);
                                                                                                                                                                                                                                            const category = document.getElementById("category").value;

                                                                                                                                                                                                                                              if (!title || isNaN(amount)) return;

                                                                                                                                                                                                                                                const { error } = await db.from("expenses").insert([{ title, amount, category }]);
                                                                                                                                                                                                                                                  if (error) return alert("Error adding expense: " + error.message);

                                                                                                                                                                                                                                                    expenseForm.reset();
                                                                                                                                                                                                                                                      loadExpenses();
                                                                                                                                                                                                                                                      });

                                                                                                                                                                                                                                                      async function deleteExpense(id) {
                                                                                                                                                                                                                                                        const { error } = await db.from("expenses").delete().eq("id", id);
                                                                                                                                                                                                                                                          if (error) return alert("Error deleting: " + error.message);

                                                                                                                                                                                                                                                            loadExpenses();
                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                            checkSession();
                                                                                                                                                                                                                                                            