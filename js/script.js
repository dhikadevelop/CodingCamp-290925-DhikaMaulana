const form = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoDate = document.getElementById("todo-date");
const todoList = document.getElementById("todo-list");
const filterInput = document.getElementById("filter-input");

// Tambah To-Do
form.addEventListener("submit", function(e) {
  e.preventDefault();

  const text = todoInput.value.trim();
  const date = todoDate.value;

  if (text === "" || date === "") {
    alert("Form tidak boleh kosong!");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${text} - <small>${date}</small></span>
    <button class="delete-btn">Hapus</button>
  `;

  todoList.appendChild(li);

  // Reset form
  todoInput.value = "";
  todoDate.value = "";
});

// Hapus To-Do
todoList.addEventListener("click", function(e) {
  if (e.target.classList.contains("delete-btn")) {
    e.target.parentElement.remove();
  }
});

// Filter To-Do
filterInput.addEventListener("keyup", function() {
  const filterValue = filterInput.value.toLowerCase();
  const items = todoList.getElementsByTagName("li");

  Array.from(items).forEach(function(item) {
    const text = item.textContent.toLowerCase();
    if (text.includes(filterValue)) {
      item.style.display = "";
    } else {
      item.style.display = "none";
    }
  });
});
