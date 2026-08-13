import React from 'react'
import { useContext, useEffect } from 'react'
import { StudentContext } from '../context/StudentContext'
import "../StudentList.css"
function StudentList() {
  const { students, fetchStudents } = useContext(StudentContext)

  useEffect(() => {
    fetchStudents();
  }, [])

  return (
    <div>
      <h1>Welcome to students list page</h1>

      <div  className="students-list">
        {students.length &&
          students.map((student, index) => {
            return <div key={student._id} className="student-card">
              <h2 className="s-name">{student.name}</h2>
              <p className="s-gender">{student.gender}</p>
              <p className="s-degree">{student.degree}</p>
              <p className="s-email">{student.email}</p>
            </div>
          })
        }
      </div>
    </div>
  )
}

export default StudentList