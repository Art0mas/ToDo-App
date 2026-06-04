const list = document.getElementById('todo-list');
const itemCountSpan = document.getElementById('item-count');
const uncheckedCountSpan = document.getElementById('unchecked-count');

let todos = JSON.parse(localStorage.getItem('todos')) || [];

function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

function newTodo() {
  const text = prompt('Введіть нову справу:');
  
  if (text && text.trim() !== '') {
    const todo = {
      id: Date.now(), 
      text: text.trim(),
      checked: false
    };
    
    todos.push(todo);
    saveTodos();    
    render();       
  }
}

function renderTodo(todo) {
  const textClass = todo.checked ? 'text-success text-decoration-line-through' : '';
  
  return `
    <li class="list-group-item">
      <input type="checkbox" class="form-check-input me-2" id="${todo.id}" ${todo.checked ? 'checked' : ''} onchange="checkTodo(${todo.id})" />
      <label for="${todo.id}"><span class="${textClass}">${todo.text}</span></label>
      <button class="btn btn-danger btn-sm float-end" onclick="deleteTodo(${todo.id})">delete</button>
    </li>
  `;
}

function render() {
  const htmlString = todos.map(todo => renderTodo(todo)).join('');
  list.innerHTML = htmlString;
  
  updateCounter();
}

function updateCounter() {
  itemCountSpan.textContent = todos.length;
  
  const uncheckedTodos = todos.filter(todo => !todo.checked);
  uncheckedCountSpan.textContent = uncheckedTodos.length;
}

function deleteTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  
  saveTodos();
  render();
}

function checkTodo(id) {
  const todo = todos.find(t => t.id === id);
  
  if (todo) {
    todo.checked = !todo.checked; 
    saveTodos();
    render();
  }
}

render();