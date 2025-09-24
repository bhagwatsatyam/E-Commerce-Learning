// import React, { useState, useEffect } from 'react';
// import api from '../api/apiService';

// function CourseDetails({ courseId, token, onViewChange }) {
//     const [course, setCourse] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [enrolling, setEnrolling] = useState(false);
//     const [enrollmentMessage, setEnrollmentMessage] = useState('');

//     useEffect(() => {
//         const fetchCourse = async () => {
//             try {
//                 const data = await api.getCourseById(courseId, token);
//                 setCourse(data);
//             } catch (err) {
//                 setError(err.message);
//             } finally {
//                 setLoading(false);
//             }
//         };
//         fetchCourse();
//     }, [courseId, token]);

//     const handleEnroll = async () => {
//         setEnrolling(true);
//         setEnrollmentMessage('');
//         try {
//             await api.enrollInCourse(courseId, token);
//             setEnrollmentMessage({ type: 'success', text: 'Successfully enrolled! Redirecting to your dashboard...' });
//             setTimeout(() => onViewChange('dashboard'), 2000);
//         } catch (err) {
//             setEnrollmentMessage({ type: 'error', text: err.message });
//         } finally {
//             setEnrolling(false);
//         }
//     };

//     if (loading) return <div className="text-center p-10"><i className="fas fa-spinner fa-spin text-4xl text-indigo-600"></i></div>;
//     if (error) return <div className="text-center text-red-500 p-10">Error: {error}</div>;
//     if (!course) return <div className="text-center p-10">Course not found.</div>;

//     return (
//         <div className="bg-white p-8 rounded-lg shadow-lg fade-in max-w-4xl mx-auto">
//             <button onClick={() => onViewChange('courses')} className="text-indigo-600 hover:underline mb-6">&larr; Back to Courses</button>
//             <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{course.title}</h1>
//             <p className="text-lg text-gray-700 mb-6">{course.description}</p>
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
//                 <div className="bg-gray-50 p-4 rounded-lg flex items-center"><i className="fas fa-chalkboard-teacher text-indigo-500 mr-3"></i> <strong>Instructor:</strong> <span className="ml-2">{course.instructor || 'N/A'}</span></div>
//                 <div className="bg-gray-50 p-4 rounded-lg flex items-center"><i className="fas fa-clock text-indigo-500 mr-3"></i> <strong>Duration:</strong> <span className="ml-2">{course.duration || 'Self-paced'}</span></div>
//                 <div className="bg-gray-50 p-4 rounded-lg flex items-center"><i className="fas fa-layer-group text-indigo-500 mr-3"></i> <strong>Category:</strong> <span className="ml-2">{course.category || 'General'}</span></div>
//                 <div className="bg-gray-50 p-4 rounded-lg flex items-center"><i className="fas fa-book-open text-indigo-500 mr-3"></i> <strong>Prerequisites:</strong> <span className="ml-2">{course.prerequisites || 'None'}</span></div>
//             </div>

//             <button onClick={handleEnroll} disabled={enrolling} className="w-full bg-green-500 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-green-600 disabled:bg-gray-400 transition">
//                 {enrolling ? 'Processing...' : 'Enroll in this Course'}
//             </button>
//             {enrollmentMessage && <p className={`mt-4 text-center ${enrollmentMessage.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>{enrollmentMessage.text}</p>}
//         </div>
//     );
// }

// export default CourseDetails;

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api/api.js";

const CourseDetails = () => {
    const { id } = useParams();
    const [course, setCourse] = useState(null);

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const response = await api.get(`/courses/${id}`);
                setCourse(response.data);
            } catch (err) {
                console.error("Error fetching course details", err);
            }
        };
        fetchCourse();
    }, [id]);

    if (!course) return <p>Loading...</p>;

    return (
        <div>
            <h2>{course.title}</h2>
            <p>{course.description}</p>
        </div>
    );
};

export default CourseDetails;
