function showWelcome(){
    alert("welcoming the student to ricr")
}
let p=document.getElementById("p")
let p1=document.getElementById("p1")
let p2=document.getElementById("p2")
p.addEventListener("mouseover",()=>{
    p.style.fontSize="30px";
})
p.addEventListener("mouseout",()=>{
    p.style.fontSize="20px";
}
)
p2.addEventListener("dblclick",()=>{
    p2.style.color="red";
}
)
p1.addEventListener("mouseup",()=>{
    p1.style.color="yellow";
})
p1.addEventListener("mousedown",()=>{
    p1.style.color="black";
})