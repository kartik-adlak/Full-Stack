
let studentInput = document.getElementById("studentInput");
let keyPressed = document.getElementById("keyPressed");
let keyReleased = document.getElementById("keyReleased");
studentInput.onkeydown = ()=>{
    keyPressed.textContent = "A key was pressed";
};
studentInput.onkeyup = ()=>{
    keyReleased.textContent = "The key was released";
};
let courseInput = document.getElementById("courseInput");
let pressStatus = document.getElementById("pressStatus");
let releaseStatus = document.getElementById("releaseStatus");
courseInput.onkeydown = ()=>{
    pressStatus.textContent = "A key is pressed in the course portal!";
};
courseInput.onkeyup = ()=>{
    releaseStatus.textContent = "The key is released in the course portal!";
};