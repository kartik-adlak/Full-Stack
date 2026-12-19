import StudentDetails from "../components/StudentDetails"
import CourseCard from "../components/CourseCard"

const Home = ()=> {

     const Course = {
        Cname: 'Java Full Stack Development',
        Cduration: "200 hrs",
    }


    return(
        <>
        <div>Props and  Components</div>
        <div>This is Home Page</div>

        <StudentDetails Name="ABCD" Age="24"/>
        <StudentDetails Name="EFGH" Age="20"/>
        <StudentDetails Name="IJKL" Age="23"/>

        <CourseCard Course = {Course}/>
        </>
    )
}

export default Home