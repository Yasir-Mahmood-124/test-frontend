
import React, { useState, useEffect } from "react";
import { addStudent, getStudents } from "../services/studentService";

function StudentManagement() {

    // Store form data
    const [student, setStudent] = useState({
        studentName: "",
        studentEmail: "",
        studentCourse: "",
        studentFee: ""
    });

    // Store all students
    const [students, setStudents] = useState([]);

    // Handle input changes
    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    // Get students from backend
    const fetchStudents = async () => {
        try {
            const data = await getStudents();
            setStudents(data);
        }
        catch (error) {
            console.log("Error fetching students:", error);
        }
    };

    // Add student
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await addStudent({
                ...student,
                studentFee: Number(student.studentFee)
            });

            alert(response);

            // Clear form
            setStudent({
                studentName: "",
                studentEmail: "",
                studentCourse: "",
                studentFee: ""
            });

            // Refresh student table
            fetchStudents();
        }
        catch (error) {
            console.log("Error adding student:", error);
            alert("Unable to add student");
        }
    };

    // Run when component loads
    useEffect(() => {
        fetchStudents();
    }, []);

    return (
        <div className="container mt-5">

            <h2>Student Management System</h2>

            {/* Student Form */}
            <h4 className="mt-4">Add New Student</h4>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="studentName"
                    placeholder="Enter Student Name"
                    value={student.studentName}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    name="studentEmail"
                    placeholder="Enter Student Email"
                    value={student.studentEmail}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="text"
                    name="studentCourse"
                    placeholder="Enter Student Course"
                    value={student.studentCourse}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="number"
                    name="studentFee"
                    placeholder="Enter Student Fee"
                    value={student.studentFee}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button type="submit">
                    Add Student
                </button>

            </form>

            <hr />

            {/* Student Table */}
            <h4>All Students</h4>

            <table border="1" cellPadding="10" cellSpacing="0">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Course</th>
                        <th>Fee</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((item) => (
                        <tr key={item._id}>
                            <td>{item.studentName}</td>
                            <td>{item.studentEmail}</td>
                            <td>{item.studentCourse}</td>
                            <td>{item.studentFee}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </div>
    );
}

export default StudentManagement;
