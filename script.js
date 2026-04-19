const taskForm = document.getElementById('taskForm');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const totalTasks = document.getElementById('totalTasks');
const activeTasks = document.getElementById('activeTasks');
const completedTasks = document.getElementById('completedTasks');
const taskMessage = document.getElementById('taskMessage');
const clearCompletedBtn = document.getElementById('clearCompleted');
const filterButtons = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('themeToggle');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

const saveTasks = () => {
  localStorage.setItem('tasks', JSON.stringify(tasks));
};

const saveTheme = (theme) => {
  localStorage.setItem('theme', theme);
};

const loadTheme = () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.add('light');
  }
};

const updateStats = () => {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const active = total - completed;

  totalTasks.textContent = total;
  activeTasks.textContent = active;
  completedTasks.textContent = completed;
};

const getFilteredTasks = () => {
  if (currentFilter === 'active') {
    return tasks.filter(task => !task.completed);
  }

  if (currentFilter === 'completed') {
    return tasks.filter(task => task.completed);
  }

  return tasks;
};

const renderTasks = () => {
  const filteredTasks = getFilteredTasks();
  taskList.innerHTML = '';

  if (filteredTasks.length === 0) {
    taskMessage.textContent = 'Bu filter bo‘yicha vazifa topilmadi.';
  } else {
    taskMessage.textContent = `${filteredTasks.length} ta vazifa ko‘rsatildi.`;
  }

  if (tasks.length === 0) {
    taskMessage.textContent = 'Hozircha vazifa yo‘q. Birinchi vazifani qo‘shing.';
  }

  filteredTasks.forEach(task => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;

    li.innerHTML = `
      <div class="task-info">
        <input class="task-check" type="checkbox" ${task.completed ? 'checked' : ''} data-id="${task.id}" />
        <p class="task-title">${task.title}</p>
      </div>
      <button class="delete-btn" data-delete="${task.id}">O‘chirish</button>
    `;

    taskList.appendChild(li);
  });

  updateStats();
  saveTasks();
};

const addTask = (title) => {
  tasks.unshift({
    id: Date.now(),
    title,
    completed: false
  });

  renderTasks();
};

const toggleTask = (id) => {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );

  renderTasks();
};

const deleteTask = (id) => {
  tasks = tasks.filter(task => task.id !== id);
  renderTasks();
};

const clearCompleted = () => {
  tasks = tasks.filter(task => !task.completed);
  renderTasks();
};

taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = taskInput.value.trim();

  if (!title) {
    taskInput.focus();
    return;
  }

  addTask(title);
  taskInput.value = '';
  taskInput.focus();
});

taskList.addEventListener('click', (e) => {
  const deleteId = Number(e.target.dataset.delete);
  if (deleteId) {
    deleteTask(deleteId);
  }
});

taskList.addEventListener('change', (e) => {
  if (e.target.classList.contains('task-check')) {
    toggleTask(Number(e.target.dataset.id));
  }
});

clearCompletedBtn.addEventListener('click', clearCompleted);

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  const currentTheme = document.body.classList.contains('light') ? 'light' : 'dark';
  saveTheme(currentTheme);
});

loadTheme();
renderTasks();
