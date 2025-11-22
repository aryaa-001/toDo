let input = document.querySelector('input');
let button = document.querySelector('.add');
let todoContainer = document.querySelector('.todo-container');
let btn2 = document.querySelector('.btn-2');
let deleteBtn = document.querySelector('.delete-btn')
let popup = document.querySelector('.popup')

let todoItem = JSON.parse(localStorage.getItem('item')) || [];

const saveTheData = () => {
  localStorage.setItem('item', JSON.stringify(todoItem))
};

//Rendering

const render = () => {

  todoContainer.innerHTML = '';

  todoItem.forEach((task, index) => {
  todoContainer.innerHTML += `
    <div class="taskss" data-index="${index}">
      <p><input class="checkbox" type="checkbox" ${task.completed ? 'checked' : ''}></p>
      <p class="task-name ${task.completed ? 'completed' : ''}"><i>${task.name}</i></p>
      <div class="buttons">
        <button class="btn-1">Update</button>
        <button class="btn-2">Remove</button>
      </div>
    </div>
  `;
});
}

//pop-up controls

let popupInput = popup.querySelector('.popup-input');
let okBtn = popup.querySelector('.ok');
let cancelBtn = popup.querySelector('.cancel');

const showPopup = () => {
  popup.style.visibility = 'visible';
  popupInput.focus();
}

const hidePopup = () => {
  popup.style.visibility = 'hidden';
  popupInput.value = '';
}

let editingIndex = null;

let onclick = () => {
  if(popupInput.value.trim() === ''){
  alert('You can not save the empty box');
return;
  }
  todoItem[editingIndex].name = popupInput.value.trim();
  saveTheData();
  render();
  hidePopup();
}

okBtn.onclick = () => {
   onclick();
}

popupInput.onkeydown = (e) => {
   if (e.key === "Enter") {
    onclick();
  }
}

cancelBtn.onclick = () => {
  hidePopup();
  editingIndex = null;
}

//Deletion

todoContainer.addEventListener('click', e => {
  if(e.target.matches('.btn-2')){
    const taskDiv = e.target.closest('.taskss');
    const index = Number(taskDiv.dataset.index);

    todoItem.splice(index, 1);
    saveTheData();

    render();
  }

 if(e.target.matches('.btn-1')){
    const taskDiv = e.target.closest('.taskss');
    const index = Number(taskDiv.dataset.index);
    
    editingIndex = index;
    popupInput.value = todoItem[index].name;
    showPopup();
 }

})

render();

//Saving of tasks in an Array

let save = () => {
  if(!input.value.trim()) return;
  todoItem.push({
    name: input.value,
    completed: false
  });
  saveTheData();
  
  render();
  input.value = '';
}

button.addEventListener('click', save);

input.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    save();
  }
});


//checkbox

todoContainer.addEventListener('change', function (e) {
  
  if (e.target.type === 'checkbox') {
    const taskCheckbox = e.target.closest('.taskss');
    
    const index = Number((taskCheckbox.dataset.index));
    const checked = e.target.checked;

    todoItem[index].completed = checked;
    saveTheData();

    const taskName = taskCheckbox.querySelector('.task-name');
    
    if(checked){
       taskName.classList.add('completed');
       }
    else{
      taskName.classList.remove('completed');
      }
 }
});

deleteBtn.addEventListener('click', () => {
  todoItem = [];
  saveTheData();
  render();
})

