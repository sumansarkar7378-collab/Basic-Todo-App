let taskPanel=document.querySelector('.list');
let template=document.querySelector('.template');
let ADD=document.querySelector('.add-task');
function addtask(task){
    let newTask=template.cloneNode(true);
    newTask.classList.remove('template');
    taskPanel.append(newTask);
    let text=newTask.querySelector('input');
    text.focus();
    text.addEventListener("keydown",(e)=>{
        if(e.key=='Enter'){
            text.blur();
        }
    })
    let DONE=newTask.querySelector('.done-button');
    let EDIT=newTask.querySelector('.edit-button');
    let DELETE=newTask.querySelector('.delete-button');
    DONE.addEventListener("click",()=>{
        newTask.classList.add('taskdone');
    })
    DELETE.addEventListener("click",()=>{
        newTask.remove();
    })
    EDIT.addEventListener("click",()=>{
        console.dir(text);
        text.value="";
        text.focus();
    })


}
ADD.addEventListener("click",(e)=>{
    addtask();  
})