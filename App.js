const todoinput = document.getElementById("todoInput");
 const myform =document.getElementById("myform");
 const clearall = document.getElementById("clearbutton");
  const list =document.getElementById("list");
// todoinput.addEventListener("change",function(){

// })


myform.addEventListener("submit", (event)=>{
    event.preventDefault();
   
   
    const task = document.createElement("li");
    task.textContent = todoinput.value;
    list.appendChild(task);

})

clearall.addEventListener("click",()=>{
     
      list.replaceChildren();

})

