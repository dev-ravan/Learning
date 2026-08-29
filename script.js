const input = document.getElementById("inputBox");
const saveBtn = document.getElementById("saveBtn");
const showBtn = document.getElementById("showBtn");

saveBtn.addEventListener("click",()=>{
    const val = input.value;
    localStorage.setItem("val", val)
    input.value = "";
})

showBtn.addEventListener("click",()=>{
    alert(localStorage.getItem("val"))
})