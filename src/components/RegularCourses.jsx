import React from 'react'
import { Link } from 'react-router-dom'
import { getCourses } from '../utils/storage'

export function RegularCourses(){
  const data = getCourses('COURSES') || []

  return (
    <section>
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">Regular Programmes</h2>
        <Link to="/courses" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition">← Back to Programmes</Link>
      </div>
      <div className="space-y-4">
        {data.map(c => (
          <div key={c.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-white border border-gray-200 rounded shadow-sm hover:shadow-md transition">
            <div className="mb-4 md:mb-0">
              <h3 className="text-lg font-semibold text-gray-800">{c.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{c.duration} • {c.level} • {(c.tags||[]).join(', ')}</p>
            </div>
            <div className="flex-shrink-0 flex gap-2">
              <Link to={`/course/COURSES/${c.id}`} className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded hover:bg-indigo-700 transition">View Syllabus</Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
