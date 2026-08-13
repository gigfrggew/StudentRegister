import { createContext,useState} from "react";
import axios from "axios";
const StudentContext=createContext();

function StudentContextProvider({children}){
    const [students,setStudents]=useState([])

    async function fetchStudents(){
        try {
            const response=await axios.get("http://localhost:5000/students")
            setStudents(response.data.student)

            console.log(response.data)
        } catch (error) {
            console.log("error fetching students")
        }
    }
    return(
        <StudentContext.Provider value={{students,fetchStudents}}>
            {children}
        </StudentContext.Provider>
    )
}

export {StudentContext,StudentContextProvider}