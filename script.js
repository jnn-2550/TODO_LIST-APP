const input = document.getElementById('todo_input');
const addButton = document.getElementById('add_btn');


const ArrayOfTodos = [];

addButton.addEventListener('click', addTodoItem);

function addTodoItem(){
  const todoText = input.value.trim();
  if(todoText === "") return;

  ArrayOfTodos.push(todoText);
  input.value = "";
  renderTodoList();
}

function renderTodoList(){
  const todoList = document.getElementById('todo_list');
  todoList.innerHTML = "";

  for(let i = 0; i < ArrayOfTodos.length; i++){
    todoList.innerHTML += `<li>${ArrayOfTodos[i]} <button class = "delete_btn" onclick="deleteTodoItem(${i})">Delete</button></li>`;
  }
}

  function deleteTodoItem(index){
    ArrayOfTodos.splice(index, 1);
    renderTodoList();
  }
