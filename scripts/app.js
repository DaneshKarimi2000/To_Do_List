
document.getElementById("AddItem").addEventListener("click", AddList);

function AddList(){
  let inputs = document.getElementById('in')
  if(inputs.value === '') return;

  let li = document.createElement('li');
  li.classList.add('list');
  li.innerHTML = `<h3>${inputs.value.trim()}</h3>`;

  let btn_del = document.createElement('button')
  btn_del.textContent = 'X'
 btn_del.classList.add('delet_btn')

 li.appendChild(btn_del)

 let uls =document.getElementById('taskList')
 uls.appendChild(li)

 inputs.value = ''
  btn_del.addEventListener('click', () => {
    li.remove();
  });
}