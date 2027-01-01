let deleteToggle = false;
let editToggle = false;
let branch = null;
const main = document.querySelector('main');
let branches = document.querySelectorAll('.branch');
const deleteNoteButton = document.getElementById('deleteNoteButton');
const editNoteButton = document.getElementById('editNoteButton');

function createNote(){

    let note = document.createElement('div');
    note.className = 'branch'
    note.textContent = 'New Note';
    main.appendChild(note);
    branches = document.querySelectorAll('.branch')
}

function deleteNote(){
    deleteToggle =! deleteToggle;
    editToggle = false;
    editNoteButton.classList.remove('activeButton');
    if (deleteToggle == true){
        deleteNoteButton.classList.add('activeButton');
    }
    else{
        deleteNoteButton.classList.remove('activeButton');
    }
}

function editNote(){
    editToggle =! editToggle;
    deleteToggle = false;
    deleteNoteButton.classList.remove('activeButton');
    if (editToggle == true){
        editNoteButton.classList.add('activeButton');
    }
    else{
        editNoteButton.classList.remove('activeButton');
    }
}

main.addEventListener('click', (event)=>{
    if(!event.target.classList.contains('branch'))return;
    selectedDiv = event.target;
    if (editToggle == true){
        currentText = selectedDiv.textContent;
        editedText = prompt('Edit Text:',currentText);
        if (editedText.length > 0 && editedText !== null){
            selectedDiv.textContent = editedText;
        }
        else {
            selectedDiv.textContent = currentText;
        }
    }
    if (deleteToggle == true){
        selectedDiv.remove();
    }

})