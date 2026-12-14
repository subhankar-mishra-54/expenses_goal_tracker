const db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const authSection = document.getElementById("auth-section");
const appSection = document.getElementById("app-section");
const authForm = document.getElementById("auth-form");
const signupBtn = document.getElementById("signup-btn");
const logoutBtn = document.getElementById("logout-btn");
const expenseForm = document.getElementById("expense-form");
const list = document.getElementById("expense-list");

// Check session on page load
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

                                  // Log In
                                  authForm.addEventListener("submit", async (e) => {
                                    e.preventDefault();
                                      const email = document.getElementById("email").value.trim();
                                        const password = document.getElementById("password").value;

                                          const { data, error } = await db.auth.signInWithPassword({ email, password });
                                            if (error) return alert("Login failed: " + error.message);

                                              toggleView(data.session);
                                              });

                                              // Sign Up
                                              signupBtn.addEventListener("click", async () => {
                                                const email = document.getElementById("email").value.trim();
                                                  const password = document.getElementById("password").value;

                                                    if (!email || password.length < 6) {
                                                        return alert("Enter a valid email and a password of at least 6 characters.");
                                                          }

                                                            const { data, error } = await db.auth.signUp({ email, password });
                                                              if (error) return alert("Signup failed: " + error.message);

                                                                if (data.session) {
                                                                    toggleView(data.session);
                                                                      } else {
                                                                          alert("Account created! Now tap Log In.");
                                                                            }
                                                                            });

                                                                            // Log Out
                                                                            logoutBtn.addEventListener("click", async () => {
                                                                              await db.auth.signOut();
                                                                                toggleView(null);
                                                                                });

                                                                                // READ
                                                                                async function loadExpenses() {
                                                                                  const { data, error } = await db
                                                                                      .from("expenses")
                                                                                          .select("*")
                                                                                              .order("created_at", { ascending: false });

                                                                                                if (error) return console.error("Load error:", error.message);

                                                                                                  list.innerHTML = data
                                                                                                      .map(
                                                                                                            (item) => `
                                                                                                                  <li>
                                                                                                                          <span>${item.title} — ₹${item.amount}</span>
                                                                                                                                  <button onclick="deleteExpense(${item.id})">Delete</button>
                                                                                                                                        </li>`
                                                                                                                                            )
                                                                                                                                                .join("");
                                                                                                                                                }

                                                                                                                                                // CREATE
                                                                                                                                                expenseForm.addEventListener("submit", async (e) => {
                                                                                                                                                  e.preventDefault();
                                                                                                                                                    const title = document.getElementById("title").value.trim();
                                                                                                                                                      const amount = parseFloat(document.getElementById("amount").value);

                                                                                                                                                        if (!title || isNaN(amount)) return;

                                                                                                                                                          const { error } = await db.from("expenses").insert([{ title, amount }]);
                                                                                                                                                            if (error) return alert("Error adding expense: " + error.message);

                                                                                                                                                              expenseForm.reset();
                                                                                                                                                                loadExpenses();
                                                                                                                                                                });

                                                                                                                                                                // DELETE
                                                                                                                                                                async function deleteExpense(id) {
                                                                                                                                                                  const { error } = await db.from("expenses").delete().eq("id", id);
                                                                                                                                                                    if (error) return alert("Error deleting: " + error.message);

                                                                                                                                                                      loadExpenses();
                                                                                                                                                                      }

                                                                                                                                                                      checkSession();
                                                                                                                                                                      