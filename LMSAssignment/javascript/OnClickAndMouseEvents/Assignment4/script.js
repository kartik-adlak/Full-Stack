let studentName = document.getElementById("stName");
let namePreview = document.getElementById("namePreview");
studentName.addEventListener("input",()=>{
    namePreview.textContent = studentName.value || "Your name will appear here.";
});
let courseName = document.getElementById("courseName");
let coursePreview = document.getElementById("coursePreview");
courseName.addEventListener("input",()=>{
    coursePreview.textContent = courseName.value || "Your course will appear here.";
});

let enrollmentForm = document.getElementById("enrollmentForm");
let message = document.getElementById("message");

enrollmentForm.addEventListener("submit",(event)=>{
    event.preventDefault();

    message.textContent = "Enrollment form submitted!";
});