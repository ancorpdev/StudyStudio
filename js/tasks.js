
/* ==================================
   StudyStudio - Tasks Manager
   ================================== */

document.addEventListener("DOMContentLoaded", () => {

  const taskInput = document.getElementById("task-input");
  const subjectInput = document.getElementById("task-subject");
  const addButton = document.getElementById("add-task-btn");
  const taskList = document.getElementById("task-list");
  const emptyMessage = document.getElementById("empty-tasks");

  // जरूरी HTML elements न हों तो रुक जाएँ
  if (!taskInput || !addButton || !taskList) {
    console.warn("Tasks screen elements not found.");
    return;
  }

  // सेव किए हुए Tasks लाएँ
  let tasks = StudyStorage.get("tasks", []);

  // Tasks स्क्रीन पर दिखाएँ
  function renderTasks() {
    taskList.innerHTML = "";

    if (emptyMessage) {
      emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";
    }

    tasks.forEach((task) => {
      const item = document.createElement("div");
      item.className = "task-item";

      const title = document.createElement("span");
      title.textContent = task.title;
      title.className = task.completed
        ? "task-title completed"
        : "task-title";

      const subject = document.createElement("small");
      subject.textContent = task.subject || "General";

      const completeButton = document.createElement("button");
      completeButton.textContent = task.completed
        ? "Undo"
        : "Complete";

      completeButton.addEventListener("click", () => {
        task.completed = !task.completed;
        saveTasks();
      });

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";

      deleteButton.addEventListener("click", () => {
        tasks = tasks.filter(t => t.id !== task.id);
        saveTasks();
      });

      const details = document.createElement("div");
      details.className = "task-details";
      details.append(title, subject);

      const actions = document.createElement("div");
      actions.className = "task-actions";
      actions.append(completeButton, deleteButton);

      item.append(details, actions);
      taskList.appendChild(item);
    });
  }

  // Tasks सेव करें
  function saveTasks() {
    StudyStorage.save("tasks", tasks);
    renderTasks();
  }

  // नया Task जोड़ें
  function addTask() {
    const title = taskInput.value.trim();
    const subject = subjectInput
      ? subjectInput.value.trim()
      : "";

    if (!title) {
      alert("Please enter a task name!");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: title,
      subject: subject,
      completed: false
    };

    tasks.unshift(newTask);

    saveTasks();

    taskInput.value = "";

    if (subjectInput) {
      subjectInput.value = "";
    }

    taskInput.focus();
  }

  addButton.addEventListener("click", addTask);

  // Enter दबाने पर Task जोड़ें
  taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      addTask();
    }
  });

  renderTasks();

  console.log("StudyStudio Tasks Ready!");

});
