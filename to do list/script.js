// Select DOM elements
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('to-do-list');

// Load tasks from LocalStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Function to save tasks to LocalStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Function to create a task element in the DOM
function createTaskElement(task) {
    const li = document.createElement('li');
    if(task.completed) li.classList.add('completed');

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;
    li.appendChild(span);

    const completeBtn = document.createElement('button');
    completeBtn.className = 'Complete-button';
    completeBtn.textContent = '✔';
    completeBtn.addEventListener('click', function() {
        task.completed = !task.completed;
        li.classList.toggle('completed');
        saveTasks();
    });
    li.appendChild(completeBtn);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-button';
    deleteBtn.textContent = '🗑';
    deleteBtn.addEventListener('click', function() {
        tasks = tasks.filter(t => t !== task);
        li.remove();
        saveTasks();
    });
    li.appendChild(deleteBtn);

    todoList.appendChild(li);
}

// Function to add a new task
function addTask() {
    const taskText = input.value.trim();
    if(taskText === "") return;

    const task = { text: taskText, completed: false };
    tasks.push(task);
    createTaskElement(task);
    saveTasks();
    input.value = '';
}

// Render tasks from LocalStorage on page load
tasks.forEach(createTaskElement);

// Event listeners
addBtn.addEventListener('click', addTask);
input.addEventListener('keypress', function(e) {
    if(e.key === 'Enter') addTask();
});

// Select the new clear button
const clearBtn = document.getElementById('clear-btn');

// Clear all tasks function
function clearAllTasks() {
    tasks = [];               // Clear the tasks array
    todoList.innerHTML = '';  // Remove all tasks from DOM
    saveTasks();              // Update LocalStorage
}

// Add event listener
clearBtn.addEventListener('click', clearAllTasks);



    


