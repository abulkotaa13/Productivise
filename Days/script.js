// ---------------- DAILY ROTATION ---------------- //

const quotes = [
    "You are stronger than you think.",
    "Push yourself, because no one else will do it for you.",
    "Don’t stop when you’re tired. Stop when you’re done.",
    "Discipline is the bridge between goals and accomplishment.",
    "Small steps every day lead to big changes.",
    "Your only limit is your mind.",
    "Stay focused and never give up.",
    "Dream it. Wish it. Do it.",
    "Believe in yourself and all that you are.",
    "Success is not for the lazy."
];

const learnItems = [
    "Basic Cooking", "Baking Bread", "Making Pizza At Home", "Simple Cake Decorating",
    "Grilling Burgers", "Making Homemade Pasta", "Cooking Stir Fry", "Making Smoothies",
    "Meal Prepping For A Week", "Basic Knife Skills"
];

const challenges = [
    "Read A Book In A Week", "Run 5 Miles Without Stopping", "Learn A New Language Basics",
    "Wake Up At 5 AM For A Month", "Do 100 Push-Ups A Day", "Write A Poem Every Day For 30 Days",
    "Cook A New Recipe Every Day For A Week", "Spend A Day Without Technology",
    "Complete A 1000-Piece Puzzle", "Drink 2 Liters Of Water Daily For A Month"
];

const getIndexByDate = (arr) => {
    const today = new Date();
    const start = new Date(today.getFullYear(), 0, 0);
    const diff = today - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    return dayOfYear % arr.length;
};

document.getElementById("motivation").innerText = quotes[getIndexByDate(quotes)];
document.getElementById("learn").innerText = learnItems[getIndexByDate(learnItems)];
document.getElementById("challenge").innerText = challenges[getIndexByDate(challenges)];


// ---------------- TO-DO LIST ---------------- //

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

const saveTodos = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
};

const renderTodos = () => {
    todoList.innerHTML = "";
    todos.forEach((task, index) => {
        const li = document.createElement("li");
        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.alignItems = "center";

        const span = document.createElement("span");
        span.textContent = task;

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "✕";
        removeBtn.style.marginLeft = "10px";
        removeBtn.style.background = "transparent";
        removeBtn.style.border = "none";
        removeBtn.style.color = "#f5f5f5";
        removeBtn.style.cursor = "pointer";
        removeBtn.style.fontSize = "1rem";

        removeBtn.addEventListener("click", () => {
            todos.splice(index, 1);
            saveTodos();
            renderTodos();
        });

        li.appendChild(span);
        li.appendChild(removeBtn);
        todoList.appendChild(li);
    });
};

todoForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const taskText = todoInput.value.trim();
    if (taskText === "") return;

    todos.push(taskText);
    saveTodos();
    renderTodos();
    todoInput.value = "";
});

renderTodos();


// ---------------- POMODORO TIMER ---------------- //

const timerDisplay = document.getElementById("timer-display");
const timerButton = document.getElementById("timer-button");
const ding = new Audio("ding.mp3");

let timer;
let isRunning = false;
let isWorkTime = true;
let timeLeft = 25 * 60;

const updateDisplay = () => {
    const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
    const seconds = String(timeLeft % 60).padStart(2, "0");
    timerDisplay.textContent = `${minutes}:${seconds}`;
};

const startTimer = () => {
    timer = setInterval(() => {
        timeLeft--;
        if (timeLeft <= 0) {
            ding.play();
            clearInterval(timer);
            isWorkTime = !isWorkTime;
            timeLeft = isWorkTime ? 25 * 60 : 5 * 60;
            timerButton.textContent = "Start";
            isRunning = false;
        }
        updateDisplay();
    }, 1000);
};

timerButton.addEventListener("click", () => {
    if (!isRunning) {
        startTimer();
        timerButton.textContent = "Pause";
        isRunning = true;
    } else {
        clearInterval(timer);
        timerButton.textContent = "Start";
        isRunning = false;
    }
});

updateDisplay();
