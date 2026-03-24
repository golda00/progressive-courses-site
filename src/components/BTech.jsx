import React from "react";
import { Link } from "react-router-dom";
import { btechCourses } from "../data/syllabuses/btech";

export function BTech() {
  const courses = btechCourses;

  return (
    <section>
      <h1 className="text-2xl font-bold mb-6">BTech Programs</h1>
      <div className="space-y-4">
        {courses.map((course, i) => (
          <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-white border border-gray-200 rounded shadow-sm hover:shadow-md transition">
            <div className="mb-4 md:mb-0">
              <h3 className="text-lg font-semibold text-gray-800">{course.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{course.hours} • Core Subject</p>
            </div>
            <Link to={`/course/advanced/${course.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="flex-shrink-0 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded hover:bg-indigo-700 transition text-center">
              View Syllabus
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}