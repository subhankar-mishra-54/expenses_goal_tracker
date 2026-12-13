const db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const form = document.getElementById("expense-form");
const list = document.getElementById("expense-list");

// 1. READ: Fetch and display expenses
async function loadExpenses() {
  const { data, error } = await db
      .from("expenses")
          .select("*")
              .order("created_at", { ascending: false });

                if (error) {
                    console.error("Load error:", error.message);
                        return;
                          }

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

                                                                          // 2. CREATE: Handle form submit
                                                                          form.addEventListener("submit", async (e) => {
                                                                            e.preventDefault();
                                                                              const title = document.getElementById("title").value.trim();
                                                                                const amount = parseFloat(document.getElementById("amount").value);

                                                                                  if (!title || isNaN(amount)) return;

                                                                                    const { error } = await db.from("expenses").insert([{ title, amount }]);

                                                                                      if (error) {
                                                                                          alert("Error adding expense: " + error.message);
                                                                                              return;
                                                                                                }

                                                                                                  form.reset();
                                                                                                    loadExpenses();
                                                                                                    });

                                                                                                    // 3. DELETE: Remove an expense
                                                                                                    async function deleteExpense(id) {
                                                                                                      const { error } = await db.from("expenses").delete().eq("id", id);

                                                                                                        if (error) {
                                                                                                            alert("Error deleting: " + error.message);
                                                                                                                return;
                                                                                                                  }

                                                                                                                    loadExpenses();
                                                                                                                    }

                                                                                                                    // Load existing data when page opens
                                                                                                                    loadExpenses();
                                                                                                                    