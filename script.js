const addbtn = document.getElementById("addbtn");
const input = document.querySelector("input");
const container = document.querySelector(".container");
const priority = document.getElementById("priority");
const dateInput = document.getElementById("taskDate");

let currentCard = null;
let oldText = null;
addbtn.addEventListener("click", () => {
  if (!input.value) return;

  const note = {
    text: input.value,
    priority: priority.value,
    date: "Complete By: " + dateInput.value,
  };

  createCard(note);
  saveToLocalStorage(note);
  input.value = "";
});
function createCard(note) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerText = note.text;

  // Priority
  const priorityDiv = document.createElement("div");
  priorityDiv.innerText = note.priority + " Priority";
  priorityDiv.classList.add(note.priority.toLowerCase());
  card.appendChild(priorityDiv);

  // Date
  const dateDiv = document.createElement("div");
  dateDiv.innerText = note.date;
  card.appendChild(dateDiv);

  // Buttons
  const btns = document.createElement("div");
  btns.classList.add("btns");

  const editBtn = createIcon("edit");
  const deleteBtn = createIcon("delete");
  const doneBtn = createIcon("check");

  btns.append(editBtn, deleteBtn, doneBtn);
  card.appendChild(btns);
  container.appendChild(card);

  // Events
  doneBtn.onclick = () => card.classList.toggle("done");

  deleteBtn.onclick = () => {
    card.remove();
    deleteNote(note.text);
  };

  editBtn.onclick = () => {
    input.value = note.text;
    currentCard = card;
    oldText = note.text;
    alert("edit text and press enter")
  };
}
function createIcon(name) {
  const div = document.createElement("div");
  div.innerHTML = `<span class="material-icons">${name}</span>`;
  return div;
}
function saveToLocalStorage(note) {
  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.push(note);
  localStorage.setItem("notes", JSON.stringify(notes));
}
function deleteNote(text) {
  let notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes = notes.filter((note) => note.text !== text);
  localStorage.setItem("notes", JSON.stringify(notes));
}
input.addEventListener("keyup", (e) => {
  if (e.key === "Enter" && currentCard) {
    currentCard.firstChild.textContent = input.value;
    editNote(oldText, input.value);
    input.value = "";
    currentCard = null;
  }
});
function editNote(oldValue, newValue) {
  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.forEach((note) => {
    if (note.text === oldValue) note.text = newValue;
  });
  localStorage.setItem("notes", JSON.stringify(notes));
}
function getNotes() {
  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  notes.forEach(createCard);
}

getNotes();
