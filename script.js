// deleteFunction = false;
// editFunction = false;
// function createNote() {
//     const note = document.createElement('div');
//     note.className = 'branch';
//     note.textContent = 'New note';

//     const main = document.querySelector('main');
//     main.appendChild(note);
// }

// function deleteNote(){
//     deleteFunction = !deleteFunction;
//     editFunction = false;
//     if (deleteFunction == true) {
//         const branches = document.querySelectorAll('.branch');
//         branches.forEach(branch => branch.addEventListener('click', () => branch.remove()));
//     }
// }

// function editNote(){
//     editFunction = !editFunction;
//     deleteFunction = false;
//     if (editFunction == true) {
//         const branches = document.querySelectorAll('.branch');
//         branches.forEach(branch => branch.addEventListener('click', () => {
//             currentText = branch.textContent;
//             const editedText = prompt('Edit note:', currentText);
//             if (editedText !== null && editedText.length > 0){
//                 branch.textContent = editedText;
//             }
//             else{
//                 branch.textContent = currentText;
//             }
//         }));
//     }
// }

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

// branches.forEach (branch => branch.addEventListener('click',()=>{
//     if (editToggle == true){
//         currentText = branch.textContent;
//         editedText = prompt('Edit Text:',currentText);
//         if (editedText.length > 0 && editText !== null){
//             branch.textContent = editedText;
//         }
//         else {
//             branch.textContent = currentText;
//         }
//     }
//     if (deleteToggle == true){
//         branch.remove();
//     }
// }))
