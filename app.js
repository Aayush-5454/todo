// let span=document.querySelectorAll("span");

// let div=document.querySelectorAll("div")[0];
// let dele;
// let edit;
// let taksli=document.getElementById("taskli");
// let button=document.getElementById("btn");
// let inputField=document.getElementById("inpt");

// button.addEventListener("click",()=>{
//     let inputValue = inputField.value;
//     inputField.value='';
// let li=document.createElement("li");
// let h3=document.createElement("h3");
// h3.innerText=inputValue;
//  dele=document.createElement("button");
//  edit=document.createElement("button");
// dele.innerText="Delete";
// edit.innerText="Edit";
// li.appendChild(edit);
// li.appendChild(dele);
// li.appendChild(h3);


// let lists = document.getElementsByTagName("h3");
// for(let i=0; i<lists.length; i++){
//     if(inputValue === lists[i].innerText){
//         taksli.removeChild(lists[i]);
//     }
// }
// taksli.appendChild(li);
// dele.addEventListener("click", () => {
//         li.remove();
//     });
//     edit.addEventListener("click", () => {
//         let inputField = document.getElementById("inpt");
//         inputField.value = h3.innerText;
//         li.remove();
//         });

// })





let span = document.querySelectorAll("span");
let div = document.querySelectorAll("div")[0];
let dele;
let edit;
let taksli = document.getElementById("taskli");
let button = document.getElementById("btn");
let inputField = document.getElementById("inpt");

window.onload = function () {
    let storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    storedTasks.forEach(task => {
        addTaskToList(task);
    });
};

button.addEventListener("click", () => {
    let inputValue = inputField.value.trim();
    if (inputValue === "") return; 

    inputField.value = '';
    addTaskToList(inputValue);
    saveTask(inputValue);
});

function addTaskToList(inputValue) {
    let li = document.createElement("li");
    let h3 = document.createElement("h3");
    h3.innerText = inputValue;

    dele = document.createElement("button");
    edit = document.createElement("button");
    dele.innerText = "Delete";
    edit.innerText = "Edit";
    li.appendChild(edit);
    li.appendChild(dele);
    li.appendChild(h3);

    taksli.appendChild(li);

    dele.addEventListener("click", () => {
        li.remove();
        removeTask(inputValue);
    });

    edit.addEventListener("click", () => {
        inputField.value = h3.innerText;
        li.remove();
        removeTask(inputValue);
    });
}

function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function removeTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => t !== task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

