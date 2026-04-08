let tasks = [
    { name: "HTML", status: "" },
    { name: "CSS", status: "" },
    { name: "BOOTSTRAP", status: "" }
];

function updatetask() {

    let taskName = prompt("Enter the task name to update:");
    if (!taskName) return;

    let index = tasks.findIndex(
        t => t.name.toLowerCase() === taskName.toLowerCase()
    );

    if (index !== -1) {

        let option = prompt(
            "enter the number for update:\n1. Name\n2. Status\n3. Both"
        );

        switch(option) {

            case "1":
                let newName = prompt("Enter new name:");
                if (newName) {
                    tasks[index].name = newName;
                    alert("Task name updated");
                }
                break;

            case "2":
                let newStatus = prompt("Enter new status (Pending/In Progress/Done): //case sensitive");
                if (newStatus) {
                    tasks[index].status = newStatus;
                    alert("Task status updated");
                }
                break;

            case "3":
                let name = prompt("Enter new name:");
                let status = prompt("Enter new status (Pending/In Progress/Done): //case sensitive:");

                if (name) tasks[index].name = name;
                if (status) tasks[index].status = status;

                alert("Task updated successfully");
                break;

            default:
                alert("Invalid option");
        }

    } else {
        alert("Task not found");
    }
showtask();
    console.log(tasks);
}
function addtask() {
    let newtask = prompt("Enter new task:");

    if (newtask) {
        tasks.push({
            name: newtask,
            status: ""
        });
        alert('new task added');
        showtask(); 
    }
}


function displaytask()
{
    showtask();
}
function showtask()
{ 
    let tableBody = document.querySelector("#dis tbody");
    tableBody.innerHTML = ""; // clear old data

    tasks.forEach((task, index) => {
        let row = `
        <tr>
            <th scope="row">${index + 1}</th>
            <td>${task.name}</td>
            <td>
                <select class="status">
                        <option value="" disabled ${task.status === "" ? "selected" : ""}>SELECT</option>
 
                    <option value="Pending" ${task.status === "Pending" ? "selected" : ""}>Pending</option>
                    <option value="In Progress" ${task.status === "In Progress" ? "selected" : ""}>In Progress</option>
                    <option value="Done" ${task.status === "Done" ? "selected" : ""}>Done</option>
                </select>
            </td>
        </tr>`;

        tableBody.innerHTML += row;
    });
}

function deletetask() {
    let deltask = prompt("Enter task to delete:");

    if (!deltask)
        return;

        let index = tasks.findIndex(
            t => t.name.toLowerCase() === deltask.toLowerCase()
        );

        if (index !== -1)
              {
            tasks.splice(index, 1);
            alert("Task deleted");
        } else {
            alert("Task not found");
        }
        

    showtask();
}
    function savetask() {
    let allStatus = document.querySelectorAll(".status");

    allStatus.forEach((select, index) => {
        if (select.value !== "") 
        {
        tasks[index].status = select.value;
        }
    });


    alert("Status saved successfully!");
    showtask();
}
window.onload = showtask;