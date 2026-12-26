import { createContext, useContext, useState } from 'react';

const StudentContext = createContext();

const initialStudents = [
  {
    id: 1,
    name: 'Ayesha Khan',
    email: 'ayesha@gmail.com',
    course: 'Computer Science',
    status: 'Active',
    year: '3rd Year',
    color: 'violet',
  },
  {
    id: 2,
    name: 'Ali Ahmed',
    email: 'ali@gmail.com',
    course: 'Software Engineering',
    status: 'Active',
    year: '2nd Year',
    color: 'blue',
  },
  {
    id: 3,
    name: 'Sara Malik',
    email: 'sara@gmail.com',
    course: 'Information Technology',
    status: 'Inactive',
    year: '1st Year',
    color: 'pink',
  },
  {
    id: 4,
    name: 'Usman Raza',
    email: 'usman@gmail.com',
    course: 'Computer Science',
    status: 'Active',
    year: '4th Year',
    color: 'orange',
  },
  {
    id: 5,
    name: 'Hira Ahmed',
    email: 'hira@gmail.com',
    course: 'Business Administration',
    status: 'Active',
    year: '2nd Year',
    color: 'green',
  },
];

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(initialStudents);

  return (
    <StudentContext.Provider value={{ students, setStudents }}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  return useContext(StudentContext);
}
