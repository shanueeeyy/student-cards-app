import React from 'react';
import StudentCard from './StudentCard';

export const StudentList = () => {
  const students = [
    {
      id: 1,
      name: "Aisha Reddy",
      course: "Full Stack Development",
      score: 92,
      status: "Active",
      profilePic: "https://ui-avatars.com/api/?name=Aisha+Reddy&background=random"
    },
    {
      id: 2,
      name: "Rohit Sharma",
      course: "Data Science",
      score: 88,
      status: "Active",
      profilePic: "" // Missing image [cite: 97]
    },
    {
      id: 3,
      name: "Sneha Kapoor",
      course: "UI/UX Design",
      score: 74,
      status: "Inactive",
      profilePic: "https://ui-avatars.com/api/?name=Sneha+Kapoor&background=random"
    },
    {
      id: 4,
      name: "Vikram Singh",
      course: "Cloud Computing",
      score: null, // Missing score [cite: 111]
      status: "Active",
      profilePic: "" // Missing image [cite: 113]
    },
    {
      id: 5,
      name: "Neha Verma",
      course: "Cyber Security",
      score: 81,
      status: "", 
      profilePic: "https://ui-avatars.com/api/?name=Neha+Verma&background=random"
    },
    {
      id: 6,
      name: "Arjun Das",
      course: "AI & ML",
      score: 95,
      status: "Active",
      profilePic: "https://ui-avatars.com/api/?name=Arjun+Das&background=random"
    },
    {
      id: 7,
      name: "Priya Nair",
      course: "Full Stack Development",
      score: 67,
      status: "", 
      profilePic: "" 
    },
    {
      id: 8,
      name: "Karan Patel",
      course: "Blockchain",
      score: 78,
      status: "On Leave",
      profilePic: "https://ui-avatars.com/api/?name=Karan+Patel&background=random"
    },
    {
      id: 9,
      name: "Divya Menon",
      course: "Data Analytics",
      score: null, 
      status: "Active",
      profilePic: "https://ui-avatars.com/api/?name=Divya+Menon&background=random"
    },
    {
      id: 10,
      name: "Sameer Khan",
      course: "Mobile App Development",
      score: 89,
      status: null, 
      profilePic: ""
    }
    ];
  
    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center', padding: '20px' }}>
          {students.map((student) => (
            <StudentCard 
              key={student.id}
              name={student.name}
              course={student.course}
              score={student.score}
              status={student.status}
              profilePic={student.profilePic}
            />
          ))}
        </div>
      );
    };
    
    export default StudentList;