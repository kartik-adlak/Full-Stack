const Student = () => {

    const Subjects = ["HTML","CSS","JavaScript","React"];

    const studentData = [
        {
            name: "kartik",
            subject: "Java"
        },
        {
            name: "Nikhil",
            subject: "Python"
        },

        {
            name: "Lucky",
            subject: "HTML"
        },

    ]
  return (
<> 
      <div>Student</div>

      <div>{Subjects[0]}</div>
      <div>{Subjects[1]}</div>
      <div>{Subjects[2]}</div>
      <div>{Subjects[3]}</div>
      <div>{Subjects[4]}</div>


      <ul>
        {}
      </ul>
</>
  )
}

export default Student