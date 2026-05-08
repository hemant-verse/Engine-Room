import { initTodo } from './components/todo/todo.js';
import { initExpense } from './components/expense/expense.js';
import { initWeather } from './components/weather/weather.js';
import { initEcommerce } from './components/ecommerce/ecommerce.js';
import { initQuiz } from './components/quiz/quiz.js';

const appModules = {
  todo: null,
  expense: null,
  weather: null,
  ecommerce: null,
  quiz: null,
};

let activeApp = 'home';

document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  switchToApp('home');
});

function setupNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  
  navItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      const appName = item.getAttribute('data-app');
      switchToApp(appName);
    });
  });
}

function switchToApp(appName) {
  if (activeApp === appName) return;

  const currentSection = document.querySelector(
    `#${activeApp}-section`
  );
  if (currentSection) {
    currentSection.classList.remove('active');
  }

  const newSection = document.querySelector(`#${appName}-section`);
  if (newSection) {
    newSection.classList.add('active');
  }

  updateNavHighlight(appName);

  if (appName !== 'home' && !appModules[appName]) {
    initializeAppModule(appName);
  }

  activeApp = appName;
  window.scrollTo(0, 0);
}

function initializeAppModule(appName) {
  try {
    switch (appName) {
      case 'todo':
        appModules.todo = initTodo();
        break;
      case 'expense':
        appModules.expense = initExpense();
        break;
      case 'weather':
        appModules.weather = initWeather();
        break;
      case 'ecommerce':
        appModules.ecommerce = initEcommerce();
        break;
      case 'quiz':
        appModules.quiz = initQuiz();
        break;
    }
  } catch (error) {
    console.error(error);
  }
}

function updateNavHighlight(appName) {
  const navItems = document.querySelectorAll('.nav-item');
  
  navItems.forEach((item) => {
    const itemApp = item.getAttribute('data-app');
    if (itemApp === appName) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

export { switchToApp, appModules };
