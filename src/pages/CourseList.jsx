// import React, { useState, useEffect, useMemo } from 'react';
// import api from '../api/apiService';
// import CourseCard from '../components/courseCard';


// function CourseList({ token, onViewChange }) {
//     const [allCourses, setAllCourses] = useState([]);
//     const [filteredCourses, setFilteredCourses] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);

//     const [searchTerm, setSearchTerm] = useState('');
//     const [selectedCategory, setSelectedCategory] = useState('All');

//     const categories = useMemo(() => {
//         if (loading) return [];
//         const courseCategories = allCourses.map(c => c.category || 'General');
//         return ['All', ...new Set(courseCategories)];
//     }, [allCourses, loading]);

//     useEffect(() => {
//         const fetchCourses = async () => {
//             try {
//                 const data = await api.getCourses(token);
//                 setAllCourses(data);
//                 setFilteredCourses(data);
//             } catch (err) {
//                 setError(err.message);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchCourses();
//     }, [token]);

//     useEffect(() => {
//         let courses = [...allCourses];
//         if (selectedCategory !== 'All') {
//             courses = courses.filter(c => (c.category || 'General') === selectedCategory);
//         }
//         if (searchTerm) {
//             courses = courses.filter(c =>
//                 c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                 c.description.toLowerCase().includes(searchTerm.toLowerCase())
//             );
//         }
//         setFilteredCourses(courses);
//     }, [searchTerm, selectedCategory, allCourses]);

//     if (loading) return <div className="text-center p-10"><i className="fas fa-spinner fa-spin text-4xl text-indigo-600"></i></div>;
//     if (error) return <div className="text-center text-red-500 p-10">Error fetching courses: {error}</div>;

//     return (
//         <div className="fade-in">
//             <div className="bg-white p-6 rounded-lg shadow-md mb-8">
//                 <h1 className="text-3xl font-bold text-gray-800 mb-4">Explore Our Courses</h1>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                     <div className="md:col-span-2">
//                         <input
//                             type="text"
//                             placeholder="Search by keyword..."
//                             value={searchTerm}
//                             onChange={(e) => setSearchTerm(e.target.value)}
//                             className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                         />
//                     </div>
//                     <div>
//                         <select
//                             value={selectedCategory}
//                             onChange={(e) => setSelectedCategory(e.target.value)}
//                             className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                         >
//                             {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
//                         </select>
//                     </div>
//                 </div>
//             </div>
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                 {filteredCourses.length > 0 ? (
//                     filteredCourses.map(course => (
//                         <CourseCard key={course.id} course={course} onCourseSelect={onViewChange} />
//                     ))
//                 ) : (
//                     <p className="text-center text-gray-600 col-span-full">No courses found matching your criteria.</p>
//                 )}
//             </div>
//         </div>
//     );
// }

// export default CourseList;
import { useEffect, useState } from "react";
import { api } from "../api/api.js";

const CourseList = () => {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await api.get("/courses");
                setCourses(response.data);
            } catch (err) {
                console.error("Error fetching courses", err);
            }
        };
        fetchCourses();
    }, []);

    return (
        <div>
            <h2>Available Courses</h2>
            <ul>
                {courses.map((course) => (
                    <li key={course.id}>{course.title} - {course.description}</li>
                ))}
            </ul>
        </div>
    );
};

export default CourseList;

