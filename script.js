const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function renderTodos() {
    list.innerHTML = '';
    todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.className = todo.completed ? 'completed' : '';

    const span = document.createElement('span');
    span.textContent = todo.text;

    const actions = document.createElement('div');
    actions.classList.add('actions');

    const completeBtn = document.createElement('button');
    completeBtn.innerHTML = '✔';
    completeBtn.className = 'complete';
    completeBtn.onclick = () => {
        todos[index].completed = !todos[index].completed;
        saveTodos();
        renderTodos();
    };

    const deleteBtn = document.createElement('button');
    deleteBtn.innerHTML = '🗑';
    deleteBtn.className = 'delete';
    deleteBtn.onclick = () => {
        todos.splice(index, 1);
        saveTodos();
        renderTodos();
    };

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    list.appendChild(li);
    });
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (text !== '') {
    todos.push({ text, completed: false });
    input.value = '';
    saveTodos();
    renderTodos();
    }
});

renderTodos();