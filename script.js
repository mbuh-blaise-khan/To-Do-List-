const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// When button is clicked → add a new task
addTaskBtn.addEventListener("click", function () {
  const taskText = taskInput.value;
  if (taskText === "") {
    alert("Pls enter a task!");
    return;
  }

  // Create a new list item
  const li = document.createElement("li");
  li.textContent = taskText;

  // Create a delete button (X)
  const deleteBtn = document.createElement("span");
  deleteBtn.textContent = " ❌";

  //When delete button clicked → remove task
  deleteBtn.addEventListener("click", function () {
    taskList.removeChild(li);
  });

  // Add delete button inside li
  li.appendChild(deleteBtn);

  // Add li to ul
  taskList.appendChild(li);

  // Clear input box after adding
  taskInput.value = "";
});
