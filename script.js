const inputField=document.getElementById('ip');
const addBtn=document.getElementById('addBtn');
const taskList=document.getElementById('taskList');
const addTask=()=>{
const ipValue=inputField.value.trim();
if(ipValue!==""){
    const liItem=document.createElement('li');
    const toggleBtn=document.createElement('input');
    toggleBtn.type="checkbox";
    toggleBtn.classList.add('toggle-btn');
    toggleBtn.checked=false;
    
    toggleBtn.addEventListener('change',()=>{
        if(toggleBtn.checked){
            liItem.classList.add('completed');
        }else{
            liItem.classList.remove('completed');
        }
    });
    const taskText=document.createElement('span');
    taskText.textContent=ipValue;

    const dltbtn=document.createElement('button');
    dltbtn.textContent="Delete";
    dltbtn.classList.add('delete-btn');
    dltbtn.addEventListener('click', () => {
        liItem.remove();
    });
    liItem.appendChild(taskText);
    liItem.appendChild(toggleBtn);
    liItem.appendChild(dltbtn);
    taskList.appendChild(liItem);
    inputField.value="";
}
}
 
addBtn.addEventListener('click',addTask);
inputField.addEventListener('keypress',(e)=>{
if(e.key==="Enter"){
    addTask();
}
})