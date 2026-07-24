import React from 'react'
import { Link } from 'react-router-dom'

export function OtherCourses() {
  const options = [
    {
      title: "Regular Programmes",
      link: "/courses/regular",
      badge: "Foundational",
      desc: "Explore our foundational curriculum spanning across essential technology skills and concepts — perfect for building a strong base.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    },
    {
      title: "Advanced Programmes",
      link: "/courses/advanced",
      badge: "Specialization",
      desc: "Deep-dive specialization courses for those looking to conquer next-level industry challenges and build portfolio-ready projects.",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ]

  return (
    <section>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Explore Open Learning Paths</h1>
          <p className="text-gray-500 mt-1 text-sm">Browse all available course tracks and syllabi below.</p>
        </div>
        <Link to="/courses" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition">
          ← Back to Programmes
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
        {options.map((o, i) => (
          <Link
            key={i}
            to={o.link}
            className="group flex flex-col p-8 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg hover:border-indigo-400 transform hover:-translate-y-1 transition-all duration-300"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-indigo-600 group-hover:scale-110 transition-transform duration-300">
                {o.icon}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400 border border-indigo-200 rounded-full px-3 py-0.5 bg-indigo-50">
                {o.badge}
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{o.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{o.desc}</p>
            <div className="mt-4 text-indigo-600 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all duration-200">
              Browse Courses
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
