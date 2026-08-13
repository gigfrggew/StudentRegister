import Student from "../models/StudentModel.js"

async function StudentController(req,res){
    try {
        const student=await Student.find()

        res.status(200).json({
            message:"student data fetched successfully",
            student
        })
    } catch (error) {
        res.status(500).json({
            message:"something went wrong while seding the student data from db to frontend"
        })
    }
}

export default StudentController