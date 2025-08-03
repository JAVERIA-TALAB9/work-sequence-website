// Get elements from the DOM
        const newTaskInput = document.getElementById('newTaskInput');
        const addTaskButton = document.getElementById('addTaskButton');
        const taskList = document.getElementById('taskList');
        const allTasksBtn = document.getElementById('allTasksBtn');
        const activeTasksBtn = document.getElementById('activeTasksBtn');
        const completedTasksBtn = document.getElementById('completedTasksBtn');
        const noTasksMessage = document.getElementById('noTasksMessage');
        const allCount = document.getElementById('allCount');
        const activeCount = document.getElementById('activeCount');
        const completedCount = document.getElementById('completedCount');

        
        let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        let currentFilter = 'all'; 

       
        function renderTasks() {
            taskList.innerHTML = ''; // Clear existing tasks
            const filteredTasks = getFilteredTasks(); // Get tasks based on filter

            if (filteredTasks.length === 0) {
                noTasksMessage.style.display = 'block'; // Show "No tasks yet" message
            } else {
                noTasksMessage.style.display = 'none'; // Hide "No tasks yet" message
                filteredTasks.forEach((task, index) => {
                    // Create task item element
                    const taskItem = document.createElement('li');
                    taskItem.className = `task-item rounded-lg ${task.completed ? 'completed' : ''}`;
                    taskItem.setAttribute('data-id', task.id); // Add data-id for identification

                    taskItem.innerHTML = `
                        <input type="checkbox" ${task.completed ? 'checked' : ''}>
                        <span class="task-text" contenteditable="true">${task.text}</span>
                        <button class="delete-button">✖</button>
                    `;

                    // Add event listeners for checkbox, text editing, and delete button
                    const checkbox = taskItem.querySelector('input[type="checkbox"]');
                    checkbox.addEventListener('change', () => toggleTaskCompletion(task.id));

                    const taskText = taskItem.querySelector('.task-text');
                    taskText.addEventListener('blur', (e) => updateTaskText(task.id, e.target.textContent));
                    taskText.addEventListener('keydown', (e) => {
                        // Prevent new line on Enter and save on Enter
                        if (e.key === 'Enter') {
                            e.preventDefault();
                            taskText.blur(); 
                        }
                    });

                    const deleteButton = taskItem.querySelector('.delete-button');
                    deleteButton.addEventListener('click', () => deleteTask(task.id));

                    taskList.appendChild(taskItem); 
                });
            }
            updateTaskCounts(); 
            saveTasks(); 
        }

        /**
         * Returns tasks based on the current filter.
         * @returns {Array} Filtered tasks.
         */
        function getFilteredTasks() {
            if (currentFilter === 'active') {
                return tasks.filter(task => !task.completed);
            } else if (currentFilter === 'completed') {
                return tasks.filter(task => task.completed);
            } else {
                return tasks; // 'all'
            }
        }

        
        function addTask() {
            const taskText = newTaskInput.value.trim(); 
            if (taskText !== '') {
                // Create a new task object
                const newTask = {
                    id: Date.now().toString(), 
                    text: taskText,
                    completed: false
                };
                tasks.push(newTask); // Add new task to the array
                newTaskInput.value = ''; // Clear input field
                renderTasks(); // Re-render tasks
            }
        }

       
         /**
         * Toggles the completion status of a task.
         * @param {string} id - The ID of the task to toggle.
         */ 
    
        function toggleTaskCompletion(id) {
            tasks = tasks.map(task =>
                task.id === id ? { ...task, completed: !task.completed } : task
            );
            renderTasks(); // Re-render tasks
        }

        /**
         * Updates the text of a task.
         * @param {string} id - The ID of the task to update.
         * @param {string} newText - The new text for the task.
         */
        function updateTaskText(id, newText) {
            tasks = tasks.map(task =>
                task.id === id ? { ...task, text: newText.trim() } : task
            );
            saveTasks(); // Save tasks to localStorage
        }

        /**
         * Deletes a task from the tasks array.
         * @param {string} id - The ID of the task to delete.
         */
        function deleteTask(id) {
            tasks = tasks.filter(task => task.id !== id); // Remove the task
            renderTasks(); // Re-render tasks
        }

       
        
        function updateTaskCounts() {
            const all = tasks.length;
            const active = tasks.filter(task => !task.completed).length;
            const completed = tasks.filter(task => task.completed).length;

            allCount.textContent = all;
            activeCount.textContent = active;
            completedCount.textContent = completed;
        }

        /**
         * Sets the current filter and updates active button styles.
         * @param {string} filter - The filter to apply ('all', 'active', 'completed').
         */
        function setFilter(filter) {
            currentFilter = filter;
            // Remove active class from all buttons
            allTasksBtn.classList.remove('active');
            activeTasksBtn.classList.remove('active');
            completedTasksBtn.classList.remove('active');

            // Add active class to the clicked button
            if (filter === 'all') {
                allTasksBtn.classList.add('active');
            } else if (filter === 'active') {
                activeTasksBtn.classList.add('active');
            } else if (filter === 'completed') {
                completedTasksBtn.classList.add('active');
            }
            renderTasks(); // Re-render tasks with the new filter
        }

        /**
         * Saves the current tasks array to localStorage.
         */
        function saveTasks() {
            localStorage.setItem('tasks', JSON.stringify(tasks));
        }

        // Event Listeners
        addTaskButton.addEventListener('click', addTask);
        newTaskInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                addTask();
            }
        });

        allTasksBtn.addEventListener('click', () => setFilter('all'));
        activeTasksBtn.addEventListener('click', () => setFilter('active'));
        completedTasksBtn.addEventListener('click', () => setFilter('completed'));

        // Initial render when the page loads
        document.addEventListener('DOMContentLoaded', () => {
            renderTasks();
        });
