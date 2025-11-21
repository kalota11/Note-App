const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");

// Load notes from localStorage
function showNotes() {
    const notes = JSON.parse(localStorage.getItem("notes") || "[]");
    notesContainer.innerHTML = "";

    notes.forEach(noteText => {
        const note = createNoteElement(noteText);
        notesContainer.appendChild(note);
    });
}

// Save notes to localStorage
function updateStorage() {
    const notes = [];
    document.querySelectorAll(".note textarea").forEach(textarea => {
        notes.push(textarea.value);
    });
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Create note element
function createNoteElement(text = "") {
    const note = document.createElement("div");
    note.className = "note";

    note.innerHTML = `
        <div class="icons">
            <img src="Images/edit.png" class="editBtn" title="Edit Note">
            <img src="Images/delete.png" class="deleteBtn" title="Delete Note">
        </div>
        <textarea placeholder="Write your note...">${text}</textarea>
    `;

    const textarea = note.querySelector("textarea");
    const deleteBtn = note.querySelector(".deleteBtn");
    const editBtn = note.querySelector(".editBtn");

    // Delete note
    deleteBtn.addEventListener("click", () => {
        note.remove();
        updateStorage();
    });

    // Focus textarea
    editBtn.addEventListener("click", () => {
        textarea.focus();
    });

    // Auto resize
    textarea.addEventListener("input", () => {
        textarea.style.height = "auto";
        textarea.style.height = textarea.scrollHeight + "px";
        updateStorage();
    });

    // Initial height
    textarea.style.height = textarea.scrollHeight + "px";

    return note;
}

// Add new note
addNoteBtn.addEventListener("click", () => {
    const note = createNoteElement();
    notesContainer.appendChild(note);
    updateStorage();
});

// Show saved notes on load
showNotes();
