const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const message = document.querySelector("#message");
const list = document.querySelector("#task-list");
const emptyState = document.querySelector("#empty-state");
const totalCount = document.querySelector("#total-count");
const doneCount = document.querySelector("#done-count");

const tasks = [];

function updateStats() {
  totalCount.textContent = tasks.length;
  doneCount.textContent = tasks.filter((task) => task.done).length;
}

function renderTasks() {
  list.innerHTML = "";
  emptyState.classList.toggle("is-hidden", tasks.length > 0);

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = task.done ? "task-item is-done" : "task-item";

    const label = document.createElement("label");
    label.className = "task-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      renderTasks();
    });

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "task-remove";
    removeButton.textContent = "Удалить";
    removeButton.addEventListener("click", () => {
      const index = tasks.indexOf(task);
      tasks.splice(index, 1);
      renderTasks();
    });

    label.append(checkbox, title);
    item.append(label, removeButton);
    list.append(item);
  });

  updateStats();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = input.value.trim();

  if (!title) {
    message.textContent = "Введите текст задачи.";
    return;
  }

  tasks.push({ title, done: false });
  input.value = "";
  message.textContent = "";
  renderTasks();
});

renderTasks();
