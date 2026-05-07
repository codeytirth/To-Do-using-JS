let input = document.getElementById("taskInput");
let btn = document.getElementById("addBtn");
let list = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function create_del(li, taskText) {
    let del = document.createElement("button");

    del.innerText = "Delete";

    del.addEventListener("click", () => {
        tasks = tasks.filter(task => task !== taskText);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        li.remove();
    });
    
    li.appendChild(del);
}

tasks.forEach(task => {
    let li = document.createElement("li");

    li.innerText = task;

    create_del(li, task);

    list.appendChild(li);
});

btn.addEventListener("click", () => {
    if (input.value.trim() === "") return;

    let li = document.createElement("li");

    li.innerText = input.value;

    create_del(li, input.value);

    list.appendChild(li);

    tasks.push(input.value);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
});