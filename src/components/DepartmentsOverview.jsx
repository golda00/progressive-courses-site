import React from 'react'
import { Link } from 'react-router-dom'

export function DepartmentsOverview() {
  const depts = [
    { title: "BTech Programs", link: "/departments/btech" },
    { title: "MCA / BCA Programs", link: "/departments/mca" },
    { title: "MBA Programs", link: "/departments/mba" },
    { title: "AI Programs", link: "/departments/ai" },
  ]

  return (
    <section>
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Department Curriculum</h1>
      <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
        Explore our comprehensive syllabuses and programs tailored for different departments. Select a department layout below to view full details.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {depts.map((d, i) => (
          <Link key={i} to={d.link} className="flex items-center justify-center p-8 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg hover:border-indigo-500 transform hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-xl font-semibold text-indigo-700 text-center">{d.title}</h3>
          </Link>
        ))}
      </div>
    </section>
  )
}
