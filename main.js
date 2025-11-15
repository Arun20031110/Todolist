const input = document.getElementById("input-box");
const lc = document.getElementById("list-container");

function addTask(){
  if(input.value === ''){
    alert("Enter your notes");
  }
  else{
    let li = document.createElement("li")
    li.innerHTML = input.value;
    lc.appendChild(li);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7"
    li.appendChild(span);
  }
  input.value='';
  savedata();
}
lc.addEventListener("click", function(e){
   if(e.target.tagName === "LI"){
      e.target.classList.toggle("checked");
      savedata();
}
    else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      savedata();
    }
 }, false);
 function savedata() {
   localStorage.setItem("Data",lc.innerHTML);
 }
 function show() {
   lc.innerHTML = localStorage.getItem("Data");
 }
 show();