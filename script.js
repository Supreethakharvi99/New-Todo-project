// const todoInput = document.querySelector('.todo-input');
// const todoButton = document.querySelector(".todo-button");
// const todoList = document.querySelector(".todo-list")
// const todoFilter = document.querySelector('.filter-todo')

// document.addEventListener('DomContentLoaded',function(e){
//     getTodo();
// })
// todoButton.addEventListener('click',addTodo);
// todoList.addEventListener('click',deleteCheck);
// todoFilter.addEventListener('click',filterTodo);

// function addTodo(e){
//     //createing li element
//     const todoDiv = document.createElement('div');
//     todoDiv.className = "todo";
//     const todos = document.createElement('li');
//     todos.className = "todo-item";
//     setTodos(todoInput.value);
//     todos.appendChild(document.createTextNode(todoInput.value));
//     todoDiv.appendChild(todos);
//     todoInput.value = "";


//     //creating complete button

//     const completeBtn = document.createElement('button');
//     completeBtn.className = "complete-btn";
//     completeBtn.innerHTML = '<i class="fa fa-check"></i>'
//     todoDiv.appendChild(completeBtn);

//     //creating trash button

//     const trashBtn = document.createElement('button');
//     trashBtn.className = "trash-btn";
//     trashBtn.innerHTML = '<i class="fa fa-trash"></i>';
//     todoDiv.appendChild(trashBtn);
//     todoList.appendChild(todoDiv);
   
//     e.preventDefault();
// }

// function deleteCheck(e){
//     //delete functionalities

//   const items = e.target;
//   if(items.className ==="trash-btn"){
//     const todo = items.parentElement;
//     todo.classList.add("fall");
//     removeTodo(todo);
//     todo.addEventListener('transitionend',function(){
//         todo.remove();
//     })

//   }

//   //completed functionalities
//   if(items.className === "complete-btn"){
//     const todo = items.parentElement;
//     todo.classList.toggle('completed');

//   }

//     e.preventDefault();
// }

// function filterTodo(e){

//     const todos = todoList.childNodes;
//     todos.forEach(function (todo) {
//         switch (e.target.value){
//             case "all":
//                 todo.style.display = "flex";
//                 break;
//             case "completed":
//                 if(todo.classList.contains("completed")){
//                     todo.style.display = "flex";
//                 } else {
//                     todo.style.display = "none"
//                 }   
//                 break;
//                 case "uncompleted":
//                     if(!todo.classList.contains("completed")){
//                         todo.style.display = "flex";
//                     }else {
//                         todo.style.display = "none"
//                     }
//                     break;
//                     default:
//                         console.log(e.target.value);

//         }
//     })
//     e.preventDefault();
// }

// // to set todo in localStorage
// function setTodos(todo){
//     let todos;
//     if(localStorage.getItem('todos') === null){
//         todos = [];
//     }else {
//         todos = JSON.parse(localStorage.getItem('todos'))
//     }
//     todos.push(todo)

//     //setting to local
//     localStorage.setItem('todos', JSON.stringify(todos))

// }

// function getTodo(){
//     let todos;
//     if(localStorage.getItem('todos') === null){
//         todos = [];
//     }else {
//         todos = JSON.parse(localStorage.getItem('todos'))
//     }
//     todos.forEach(function(todo){
//  const todoDiv = document.createElement('div');
//     todoDiv.className = "todo";
//     const todos = document.createElement('li');
//     todos.className = "todo-item";
//     todos.appendChild(document.createTextNode(todo));
//     todoDiv.appendChild(todos);
//     todoInput.value = "";


//     //creating complete button

//     const completeBtn = document.createElement('button');
//     completeBtn.className = "complete-btn";
//     completeBtn.innerHTML = '<i class="fa fa-check"></i>'
//     todoDiv.appendChild(completeBtn);

//     //creating trash button

//     const trashBtn = document.createElement('button');
//     trashBtn.className = "trash-btn";
//     trashBtn.innerHTML = '<i class="fa fa-trash"></i>';
//     todoDiv.appendChild(trashBtn);
//     todoList.appendChild(todoDiv); 
//    })
// }

// function removeTodo(todo){
//     let todos;
//     if(localStorage.getItem('todos') === null){
//         todos = [];
//     }else {
//         todos = JSON.parse(localStorage.getItem('todos'))
//     }
//     const todoIndex = todo.children[0].innerText;
//     todos.splice(indexOf(todoIndex),1);
//     localStorage.setItem("todos",JSON.stringify(todos));

// }

const todoInput = document.querySelector(".todo-input");
const todoButton = document.querySelector(".todo-button");
const todoList = document.querySelector(".todo-list");

// EVENTS
document.addEventListener("DOMContentLoaded", loadTodosFromLocal);
todoButton.addEventListener("click", addTodo);

// FUNCTIONS

function addTodo(e) {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (text === "") return;

  createTodoElement(text);
  saveLocalTodo(text);
  todoInput.value = "";
}

function createTodoElement(text) {
  const todoDiv = document.createElement("div");
  todoDiv.classList.add("todo");

  const newTodo = document.createElement("li");
  newTodo.innerText = text;
  newTodo.classList.add("todo-item");
  todoDiv.appendChild(newTodo);

  const completeBtn = document.createElement("button");
  completeBtn.innerHTML = '<i class="fas fa-check"></i>';
  completeBtn.classList.add("complete-btn");
  completeBtn.addEventListener("click", () => {
    newTodo.classList.toggle("completed");
  });
  todoDiv.appendChild(completeBtn);

  const trashBtn = document.createElement("button");
  trashBtn.innerHTML = '<i class="fas fa-trash"></i>';
  trashBtn.classList.add("trash-btn");
  trashBtn.addEventListener("click", () => {
    todoDiv.remove();
    removeLocalTodo(text);
  });
  todoDiv.appendChild(trashBtn);

  todoList.appendChild(todoDiv);
}

function saveLocalTodo(todo) {
  let todos = getLocalTodos();
  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
}

function getLocalTodos() {
  let todos = localStorage.getItem("todos");
  return todos ? JSON.parse(todos) : [];
}

function loadTodosFromLocal() {
  let todos = getLocalTodos();
  todos.forEach(todo => {
    createTodoElement(todo);
  });
}

function removeLocalTodo(todoText) {
  let todos = getLocalTodos();
  const index = todos.indexOf(todoText);
  if (index !== -1) {
    todos.splice(index, 1);
    localStorage.setItem("todos", JSON.stringify(todos));
  }
}
