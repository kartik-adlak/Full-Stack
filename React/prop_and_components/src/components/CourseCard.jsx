const CourseCard = (CourseData) => {
    return (
        <>
            <div>
                <div>CourseCard</div>

                <p>
                    <span className="font-bold">Name</span>
                    <span>{CourseData.Course.Name}</span>
                </p>
            </div>
        </>
    )
}

export default CourseCard