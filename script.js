// === Teddy's SmartShop ===
// Handles adding, viewing, marking, and deleting shopping list items.
// Data is stored in localStorage for persistence.

// --- GLOBAL VARIABLES ---
const listContainer = document.getElementById("shopping-list");
const emptyMessage = document.getElementById("empty-message");
const form = document.getElementById("item-form");

// Retrieve existing items from localStorage or set an empty array
let shoppingList = JSON.parse(localStorage.getItem("shoppingList")) || [];

// === DISPLAY FUNCTION (on index.html) ===
if (listContainer) {
  displayList();
}

function displayList() {
  listContainer.innerHTML = "";

  if (shoppingList.length === 0) {
    emptyMessage.style.display = "block";
    return;
  } else {
    emptyMessage.style.display = "none";
  }

  shoppingList.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} (${item.quantity})`;
    if (item.bought) li.classList.add("bought");

    // Create buttons
    const btnContainer = document.createElement("div");

    const boughtBtn = document.createElement("button");
    boughtBtn.textContent = item.bought ? "Undo" : "Bought";
    boughtBtn.className = "delete-btn";
    boughtBtn.style.background = item.bought ? "#06d6a0" : "#118ab2";
    boughtBtn.addEventListener("click", () => toggleBought(index));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => deleteItem(index));

    btnContainer.appendChild(boughtBtn);
    btnContainer.appendChild(deleteBtn);
    li.appendChild(btnContainer);
    listContainer.appendChild(li);
  });
}

// === ADD FUNCTION (on add.html) ===
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("item-name");
    const qtyInput = document.getElementById("item-quantity");
    const msg = document.getElementById("msg");

    const name = nameInput.value.trim();
    const quantity = qtyInput.value.trim();

    if (name === "" || quantity === "") {
      msg.textContent = "⚠ Please fill in all fields!";
      msg.style.color = "red";
      return;
    }

    const newItem = { name, quantity, bought: false };
    shoppingList.push(newItem);

    // Save to localStorage
    localStorage.setItem("shoppingList", JSON.stringify(shoppingList));

    msg.textContent = "✅ Item added successfully!";
    msg.style.color = "green";

    // Clear form
    nameInput.value = "";
    qtyInput.value = "";
  });
}

// === TOGGLE BOUGHT ===
function toggleBought(index) {
  shoppingList[index].bought = !shoppingList[index].bought;
  localStorage.setItem("shoppingList", JSON.stringify(shoppingList));
  displayList();
}

// === DELETE ITEM ===
function deleteItem(index) {
  shoppingList.splice(index, 1);
  localStorage.setItem("shoppingList", JSON.stringify(shoppingList));
  displayList();
}
