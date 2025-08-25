document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");
  const category = document.getElementById("task-category");
  const list = document.getElementById("task-list");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const taskText = input.value.trim();
    const taskCategory = category.value;

    if (taskText === "") return;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${getIcon(taskCategory)} ${taskText}</span>
      <button class="complete-btn">✔</button>
    `;

    // Botón para marcar como completado
    li.querySelector(".complete-btn").addEventListener("click", () => {
      li.classList.toggle("completed");
    });

    list.appendChild(li);
    input.value = "";
  });

  function getIcon(category) {
    switch (category) {
      case "tarea": return "✅";
      case "deber": return "🧹";
      case "reunion": return "📅";
      default: return "📌";
    }
  }
});