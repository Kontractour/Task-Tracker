console.log("Script loaded successfully!");

////DOM ELEMENTS SELECTION
const taskInput = document.getElementById('task-input')
const addBtn = document.getElementById('add-btn')
const taskList = document.getElementById('task-list')
const emptyState = document.getElementById('empty-state')
const totalTaskElement = document.getElementById('total-tasks')
const completedTask = document.getElementById('completed-tasks')
const pendingTask = document.getElementById('pending-tasks')
const filterButtons = document.querySelectorAll('.filter-btn')

////TASK DATA STORAGE
let tasks = []
let taskIdCounter = 1
let currentFilter = 'all'

///Adding Task - MOVED BEFORE EVENT LISTENERS
const addTask = () => {
    const taskText = taskInput.value.trim();

    if(taskText === '') {
        alert('Please enter task');
        return
    };

    ////create task object
    const task = {
        id: taskIdCounter++,
        text: taskText,
        completed: false,
        createdAt: new Date()
    }

    ////Updating the Array with new task
    tasks.push(task)

    ///Clear input
    taskInput.value = ""
    addBtn.disabled = true

    ///update ui
    renderTask()
    updateStats()
}

// Toggle task function
const toggleTask = (taskId) => {
    const task = tasks.find(task => task.id === taskId)

    if(task) {
        task.completed = !task.completed;
        renderTask()
        updateStats()
    }
}

// Delete task function
const deleteTask = (taskId) => {
    if(confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(task => task.id !== taskId);

        renderTask()
        updateStats()
    }
} 

// Edit task function
const editTask = (taskId) => {
    const task = tasks.find(task => task.id === taskId);
    if (!task) return;
    
    const newText = prompt('Edit your task:', task.text);
    
    if (newText === null || newText.trim() === '') {
        return;
    }
    
    task.text = newText.trim();
    renderTask();
}

// Render tasks function
const renderTask = () => {
    taskList.innerHTML = '';

    let filteredTask = tasks;

    if(currentFilter === 'completed') {
        filteredTask = tasks.filter(task => task.completed)
    } else if (currentFilter === 'pending') {
        filteredTask = tasks.filter(t => !t.completed)
    }

    if(filteredTask.length === 0) {
        emptyState.style.display = 'block'
        return
    } else {
        emptyState.style.display = 'none'
    }

    // Create and append the task elements
    filteredTask.forEach(task => {
        const taskElement = createTask(task);
        taskList.appendChild(taskElement);
    });
}

// Create task element function
const createTask = (task) => {
    const li = document.createElement('li')

    li.className = `task-item ${task.completed ? 'completed' : ''}`
    li.setAttribute('data-task-id', task.id);

    li.innerHTML = `
        <div class="task-content">
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}
                onchange="toggleTask(${task.id})">
            <span class="task-text ${task.completed ? 'completed' : ''}">${escapeHtml(task.text)}</span>
        </div>
        <div class="task-actions">
            <button class="btn edit-btn" onclick="editTask(${task.id})">
                Edit
            </button>
            <button class="btn delete-btn" onclick="deleteTask(${task.id})">
                Delete
            </button>
        </div>
    `;

    return li
}

// Update statistics function
const updateStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    
    totalTaskElement.textContent = total;
    completedTask.textContent = completed;
    pendingTask.textContent = pending;
}

// Utility function to prevent XSS attacks
const escapeHtml = (text) => {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// NOW ADD EVENT LISTENERS AFTER ALL FUNCTIONS ARE DEFINED
///CLICK EVENT ON BUTTON
addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function(e) {
    if(e.key === 'Enter') {
        addTask()
    }
})

////INPUT VALIDATION
taskInput.addEventListener('input', function() {
    const isEmpty = this.value.trim() === "";
    addBtn.disabled = isEmpty;
});

////FILTERING BUTTON AND REMOVING/ADDING ACTIVE STATE
filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        filterButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active')
        currentFilter = this.dataset.filter;
        renderTask()
    })
})

// Initialize the app
const init = () => {
    addBtn.disabled = true;
    renderTask()
    updateStats()
}

init()