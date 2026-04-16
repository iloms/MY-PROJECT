document.addEventListener("DOMContentLoaded", () => {
    // Grab the elements
    const searchBar = document.querySelector("#search");
    const textarea = document.querySelector("#textarea");
    const addNote = document.querySelector("#addNote");
    const cancelNote = document.querySelector("#cancelNote");
    const renderCont = document.querySelector(".render-cont");

    // Store the notes in ana array and getItem from localStorage
    let notesList = JSON.parse(localStorage.getItem("notesList")) || [];

    // Write a function to save notes in localStorage
    function saveNotes() {
        let saved = localStorage.setItem("notesList", JSON.stringify(notesList));

        // If Something is already there alert
        if (saved !== null) {
            alert("Your notes has been saved in the localStorage");
        }
    }

    // Add an eventListener on the textArea
    textarea.addEventListener("keyup", passCheck);

    // Write a function to check if the test was passed
    function passCheck() {
        // Store the values in a variable
        let textLength = textarea.value;

        // Write a conditon to alert the user when the textRea is full
        if (textLength.length === 25) {
            // ALert the user
            alert(`Words must be less or equal to 25`);
        }
    }

    // Add an eventListener on the btn
    addNote.addEventListener("click", createNotesTemplates);

    // Write a function to createNotes 
    function createNotesTemplates() {
        // Store the values of the textarea
        let values = textarea.value;

        // WRite a condition to return nothing if its empty
        if (values === "") {
            alert(`Write something in the textarea!`);
        };

        // Create the template of the notes
        const newNotes = {
            id: Date.now(),
            noteText: values
        }

        // Add the Notes
        addNotes(newNotes);
    }

    // Create a function to addNotes to the array
    function addNotes(notes) {
        // Push the notes in an array
        notesList.push(notes);

        // Clear the values
        textarea.value = "";

        // Save the notes
        saveNotes();

        // See what it looks  like
        // console.log(notesList);

        // Render the new notes using its correct position in the array
        render(notes, notesList.length - 1);
    }

    // Write a function to diplay the notes
    function displayNotes() {
        // Clear the container before re-rendering to prevent duplicates
        renderCont.innerHTML = "";
    
        // Render for all notes created
        notesList.forEach((note, index) => render(note, index));
    }

    // CAll the displayNotes();
    displayNotes();

    // Write a function to render the notes
    function render(note, index, isExisting = false) {
        // Print the note text
        // console.log(note.noteText);

        // Assuming that isExisting is false
        if (isExisting) {
            // Find the div elemen
            const existingDiv = document.querySelector(`div[data-id='${note.id}']`);
            // If chosen div is found change the text 
            if (existingDiv) {
                existingDiv.querySelector("span").textContent = note.noteText;
                return;
            }
        }

        // Create a new Div element
        const div = document.createElement("div");

        // Add the class to the div elemnt
        div.classList.add("render-results");

        // Set a data-id for the div
        div.setAttribute("data-id", note.id);

        // Style the innerHTML
        div.innerHTML = `
            <div class="block-render">
            <h2>Note ${index + 1}</h2>
            <span>${note.noteText}</span>
            </div>
            <div class="block-btn">
            <button id="editBtn">Edit</button>
            <button id="deleteBtn" data-id="${note.id}">Delete</button>
            </div>
        `;

        // Appen it to the note container
        renderCont.appendChild(div);
        
        // Add an eventListener on the deleteBtn
        div.querySelector("#deleteBtn").addEventListener("click", () => {
            // Filter the id that it is not equal to the selected id
            notesList = notesList.filter(del => del.id !== note.id);

            // Remove the element
            div.remove();

            // Save in the localStorage
            saveNotes();
        });

        // Add an eventLisener on the edit Btn
        div.querySelector("#editBtn").addEventListener("click", () => {
            // Send an alert to input a new text
            const newNote = prompt("Edit note: ", note.noteText);

            // Write a condition to check if the edit worked
            if (newNote !== "" && newNote !== null) {
                // Call the function
                editNote(note.id, newNote);
            }
        });
    }

    // Add an eventListener on the cancel BTn
    cancelNote.addEventListener("click", clearNote);

    // Write a function to clear the note
    function clearNote() {
        if (textarea.value === "") {
            // alert the user
            alert("You have nothing on the input");
        }

        // Just clear amyway
        textarea.value = "";

        // Alert the user thst the input has been cleared
        alert("Your note has been cleared!");
    }

    // Write a function to edit Notes
    function editNote(id, newNote) {
        // Assign it in a variable
        let pickNote = notesList.find(edit => edit.id === id);

        // If the the pickNote is true give it a newNote
        if (pickNote) {
            pickNote.noteText = newNote;
        }

        // Save the changes
        saveNotes();

        // Set an index
        const index = notesList.findIndex(note => note.id === id);

        // Render it here
        render(pickNote, index, true);
    }

    // Add an eventListener on the searchBtn
    searchBar.addEventListener("keyup", searchNotes);

    // Write a function to search for notes
    function searchNotes() {
        // the user types in something
        const filter = searchBar.value.toLowerCase();

        // Get all the notes
        const notes = document.querySelectorAll(".render-results");

        // Loop through each note
        notes.forEach(noteDiv => {
            // Get the text of each Note
            const text = noteDiv.querySelector("span").textContent.toLowerCase();

            // Write a condition to see if it is found
            if (text.includes(filter)) {
                // Display it
                noteDiv.style.display = "";
            } else {
                // Show nothing
                noteDiv.style.display = "none";
            }
        });
    }
});