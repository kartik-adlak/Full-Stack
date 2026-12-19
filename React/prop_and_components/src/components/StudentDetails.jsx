const StudentDetails = (StudentData) => {

    return(
        <>
            <div className="border rounded p-5">
                <div className="text-2xl">Student Details</div>

                <p>
                    <span className="font-bold">Name</span>
                    <span>{StudentData.Name}</span>
                </p>

                 <p>
                    <span className="font-bold">Age</span>
                    <span>{StudentData.Age}</span>
                </p>
            </div>


        </>
    )
}

export default StudentDetails