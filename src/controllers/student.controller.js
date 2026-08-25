import Student from "../models/student.model.js"
import { getLoggedInUser } from "./user.controller.js"

export const createStudent = async(req, res) => {
    try {
        const { name, email, phone, age, course } = req.body 

        if( !name || !email || !phone || !age || !course ){
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields",
            })
        }
        const author = await getLoggedInUser(req.headers.authorization)
        console.log(author)

        const newStudent = await Student.create({
            name,
            email,
            phone,
            age,
            course,
            userId: author._id
        })

        res.status(201).json({
            success: true,
            message: "Student created successfully",
            data: newStudent,
        })
        
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Internal server Error",
            error: error.message,

        })
    }
}


export const getAllStudents = async(req, res) => {
    try {

        const students = await Student.find()
         res.status(200).json({
            success: true,
            message: "Students get successfully",
            data: students,
        })


        
    } catch (error) {
         res.status(500).json({
            success: false,
            message: "Internal server Error",
            error: error.message,

        })
        
    }
}


export const getSingleStudent = async (req, res) => {
  try {
    const info = req.params.id;
    console.log(info);
    

    const student = await Student.findById(info);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
        data: null,
      });
    }

    res.status(200).json({
      success: true,
      message: "Student is Here",
      data: student,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid student ID",
      error: error.message,
    });
  }
};

export const updateStudent = async(req, res) => {
   

    try {
        const updateStudentId = req.params.id
        const updateStudentInfo = req.body

        const updateStudent  = await Student.findByIdAndUpdate(updateStudentId, updateStudentInfo, {new: true, runValidators: true })

        if(!updateStudent){
            return res.status(404).json({
                success: false,
                message: "Update student Not Found",
                data: null,
            })
        }

        res.status(200).json({
            success: true,
            message: "Student is update successfully",
            data: updateStudent,
        })

        
    } catch (error) {
         res.status(500).json({
            success: false,
            message: "Internal server Error",
            error: error.message,

        }) 
    }

    
}



export const deleteStudent = async(req, res) => {
    const deleteStudentId = req.params.id
      try {
        const deleteStudent  = await Student.findByIdAndDelete(deleteStudentId)

        if(!deleteStudent){
            return res.status(404).json({
                success: false,
                message: "Delete student Not Found",
                data: null,
            })
        }
        res.status(200).json({
            success: true,
            message: "Student deleted successfully",
            data: deleteStudent,
        })

        
    } catch (error) {
         res.status(500).json({
            success: false,
            message: "Internal server Error",
            error: error.message,

        }) 
    }

}

