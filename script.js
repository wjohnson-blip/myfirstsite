// JavaScript interactions for the kitten and puppy care page.
// The controls are created here so the original HTML content stays in place.

const interactionSection = document.createElement("section");
interactionSection.id = "javascript-activities";
interactionSection.style.cssText =
  "max-width: 700px; margin: 24px auto; padding: 20px; background: white; color: #222; border-radius: 12px; font-family: Arial, sans-serif;";

const heading = document.createElement("h2");
heading.textContent = "Interactive Pet Care Activities";
interactionSection.appendChild(heading);

// 1. Button changes the content on the page.
const message = document.createElement("p");
message.textContent = "Click the button for a helpful pet-care tip.";
interactionSection.appendChild(message);

const messageButton = document.createElement("button");
messageButton.type = "button";
messageButton.textContent = "Show a pet-care tip";
messageButton.style.cssText = "padding: 10px 14px; margin: 6px 0 18px; cursor: pointer;";
interactionSection.appendChild(messageButton);

const tips = [
  "Always provide your pet with fresh, clean water.",
  "Give your pets a safe place to rest.",
  "Regular play and exercise help pets stay healthy.",
  "Ask a veterinarian about regular checkups and vaccinations."
];
let tipIndex = 0;

messageButton.addEventListener("click", () => {
  message.textContent = tips[tipIndex];
  tipIndex = (tipIndex + 1) % tips.length;
});

// 2. Typing a CSS color name changes the sample text color in real time.
const colorHeading = document.createElement("h3");
colorHeading.textContent = "Try changing the text color";
interactionSection.appendChild(colorHeading);

const colorLabel = document.createElement("label");
colorLabel.htmlFor = "pet-color-input";
colorLabel.textContent = "Type a color name (for example, blue or purple): ";
interactionSection.appendChild(colorLabel);

const colorInput = document.createElement("input");
colorInput.id = "pet-color-input";
colorInput.type = "text";
colorInput.placeholder = "Type a color";
colorInput.style.cssText = "padding: 8px; max-width: 180px;";
interactionSection.appendChild(colorInput);

const colorSample = document.createElement("p");
colorSample.textContent = "Watch this sentence change color as you type!";
colorSample.style.fontWeight = "bold";
interactionSection.appendChild(colorSample);

colorInput.addEventListener("input", () => {
  const chosenColor = colorInput.value.trim();
  if (CSS.supports("color", chosenColor)) {
    colorSample.style.color = chosenColor;
  } else if (chosenColor === "") {
    colorSample.style.color = "#222";
  }
});

// 3. Users can add tasks to a list and remove them.
const listHeading = document.createElement("h3");
listHeading.textContent = "My Pet-Care Task List";
interactionSection.appendChild(listHeading);

const taskForm = document.createElement("form");
const taskInput = document.createElement("input");
taskInput.type = "text";
taskInput.id = "pet-task-input";
taskInput.placeholder = "Enter a task";
taskInput.setAttribute("aria-label", "Enter a pet-care task");
taskInput.style.cssText = "padding: 8px; max-width: 260px;";

const addButton = document.createElement("button");
addButton.type = "submit";
addButton.textContent = "Add task";
addButton.style.cssText = "padding: 9px 12px; margin-left: 6px; cursor: pointer;";

taskForm.appendChild(taskInput);
taskForm.appendChild(addButton);
interactionSection.appendChild(taskForm);

const taskFeedback = document.createElement("p");
taskFeedback.setAttribute("aria-live", "polite");
interactionSection.appendChild(taskFeedback);

const taskList = document.createElement("ul");
interactionSection.appendChild(taskList);

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const taskText = taskInput.value.trim();

  if (!taskText) {
    taskFeedback.textContent = "Please enter a task first.";
    taskInput.focus();
    return;
  }

  const listItem = document.createElement("li");
  listItem.style.margin = "8px 0";

  const taskName = document.createElement("span");
  taskName.textContent = taskText;

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.textContent = "Remove";
  removeButton.style.cssText = "margin-left: 10px; cursor: pointer;";
  removeButton.addEventListener("click", () => {
    listItem.remove();
    taskFeedback.textContent = "Task removed.";
  });

  listItem.appendChild(taskName);
  listItem.appendChild(removeButton);
  taskList.appendChild(listItem);

  taskInput.value = "";
  taskFeedback.textContent = "Task added!";
  taskInput.focus();
});

// Add the interactive activities after the existing page content.
document.body.appendChild(interactionSection);
