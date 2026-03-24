import React from 'react'
import { Link } from 'react-router-dom'

export function CourseList() {
  const tiers = [
    { 
      title: "Regular Programmes", 
      link: "/courses/regular",
      desc: "Explore our foundational curriculum spanning across essential technology skills and concepts."
    },
    { 
      title: "Advanced Programmes", 
      link: "/courses/advanced",
      desc: "Deep-dive specialization courses for those looking to conquer next-level industry challenges."
    }
  ]

  return (
    <section>
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">Programmes</h1>
      <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
        Choose a course tier below to browse detailed syllabi and available programs.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {tiers.map((t, i) => (
          <Link key={i} to={t.link} className="flex flex-col items-center justify-center p-8 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg hover:border-indigo-500 transform hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-2xl font-semibold text-indigo-700 text-center mb-3">{t.title}</h3>
            <p className="text-center text-gray-600 text-sm">{t.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}
