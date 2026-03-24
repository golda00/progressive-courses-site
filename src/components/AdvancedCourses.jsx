import React from 'react'
import { Link } from 'react-router-dom'
import { btechCourses } from '../data/syllabuses/btech'
import { mcaCourses } from '../data/syllabuses/mca'
import { mbaCourses } from '../data/syllabuses/mba'
import { aiCourses } from '../data/syllabuses/ai'

export function AdvancedCourses(){
  const allCourses = [...btechCourses, ...mcaCourses, ...mbaCourses, ...aiCourses];
  
  // Deduplicate by title
  const uniqueCoursesMap = new Map();
  allCourses.forEach(c => {
    if (!uniqueCoursesMap.has(c.title)) {
      uniqueCoursesMap.set(c.title, c);
    }
  });
  const data = Array.from(uniqueCoursesMap.values());

  return (
    <section>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Advanced Programmes</h2>
        <Link to="/courses" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition">← Back to Programmes</Link>
      </div>
      <div className="space-y-4">
        {data.map((c, i) => (
          <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-white border border-gray-200 rounded shadow-sm hover:shadow-md transition">
            <div className="mb-4 md:mb-0">
              <h3 className="text-lg font-semibold text-gray-800">{c.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{c.hours} • Core Subject</p>
            </div>
            <div className="flex-shrink-0 flex gap-2">
              <Link to={`/course/advanced/${c.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded hover:bg-indigo-700 transition text-center">View Syllabus</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
