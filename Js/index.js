function Addbutton() {
    let input = document.getElementById("taskInput");
    let tasktext = input.value;

    if (tasktext == "") {
        return;
    }

    let task = document.createElement("li");
    task.textContent = tasktext;
    task.onclick = function () {
        if (task.style.textDecoration == "line-through") {
            task.style.textDecoration = "none";
        } else {
            task.style.textDecoration = "line-through";
        }
    };


    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";


    deleteButton.onclick = function () {
        task.remove();
    };


    task.appendChild(deleteButton);

    document.getElementById("taskList").appendChild(task);


    input.value = "";
}
