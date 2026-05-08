export function initTodo() {
  const todoContainer = document.getElementById('todo-section');
  const todoInput = todoContainer.querySelector('.todo-input-container input');
  const addTaskBtn = todoContainer.querySelector('.todo-input-container button');
  const todoList = todoContainer.querySelector('.todo-list');
  const emptyState = todoContainer.querySelector('.todo-empty-state');

  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

  renderAllTasks();

  addTaskBtn.addEventListener('click', addTask);
  todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
  });

  function addTask() {
    const taskText = todoInput.value.trim();
    if (!taskText) return;

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    tasks.push(newTask);
    saveTasks();
    renderTask(newTask);
    todoInput.value = '';
    updateEmptyState();
  }

  function renderAllTasks() {
    todoList.innerHTML = '';
    tasks.forEach((task) => renderTask(task));
    updateEmptyState();
  }

  function renderTask(task) {
    const li = document.createElement('li');
    li.classList.add('todo-item');
    li.setAttribute('data-id', task.id);
    if (task.completed) li.classList.add('completed');

    li.innerHTML = `
      <span>${task.text}</span>
      <button>Delete</button>
    `;

    li.querySelector('span').addEventListener('click', (e) => {
      task.completed = !task.completed;
      li.classList.toggle('completed');
      saveTasks();
    });

    li.querySelector('button').addEventListener('click', (e) => {
      e.stopPropagation();
      tasks = tasks.filter((t) => t.id !== task.id);
      li.remove();
      saveTasks();
      updateEmptyState();
    });

    todoList.appendChild(li);
  }

  function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }

  function updateEmptyState() {
    if (tasks.length === 0) {
      emptyState.style.display = 'block';
    } else {
      emptyState.style.display = 'none';
    }
  }

}
