const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');
let dragElement = null;

const tasks = document.querySelectorAll('.task')

tasks.forEach(task => {
    task.addEventListener("drag",() =>{
     dragElement = task;
    })
});

function addingEventListener (column){
    column.addEventListener("dragenter", (e) =>{
        e.preventDefault();
        column.classList.add("hover-over");
    })
    column.addEventListener("dragleave",(e) =>{
        e.preventDefault();
       column.classList.remove("hover-over"); 
    })
    column.addEventListener("dragover", (e) =>{
        e.preventDefault();
    })
    column.addEventListener("drop", (e) =>{
        e.preventDefault();
        column.appendChild(dragElement);
    })
}

addingEventListener(todo);
addingEventListener(progress);
addingEventListener(done);

// modal related logic
const toggleModalButton = document.querySelector('#toggle-modal')
const modal = document.querySelector(".modal")
const bgtransparent = document.querySelector(".bg")
const addTaskButton = document.querySelector("#add-new-task")

toggleModalButton.addEventListener("click",()=>{
    modal.classList.toggle("active")
})

bgtransparent.addEventListener("click",()=>{
    modal.classList.remove("active")
})

addTaskButton.addEventListener("click",()=>{

    const taskTitle = document.querySelector("#task-title-input").value
    const taskDesc = document.querySelector("#task-desc-input").value

    const div = document.createElement("div")

    div.classList.add("task")
    div.setAttribute("draggable","true")

    div.innerHTML=`
    <h2>${taskTitle}</h2>
    <p>${taskDesc}</p>
    <button>Delete</button>`

    todo.appendChild(div)

    div.addEventListener("drag",()=>{
        dragElement = div;
    })
    
    modal.classList.remove("active")
})
// modal related logic