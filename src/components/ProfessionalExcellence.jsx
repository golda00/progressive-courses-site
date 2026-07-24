import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { professionalCourses } from '../data/professionalExcellence'

const audienceFilters = ['All', 'B.Tech', 'BCA', 'MCA', 'MBA']

export function ProfessionalExcellence() {
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All'
    ? professionalCourses
    : professionalCourses.filter(c => c.audience.includes(filter))

  return (
    <section className="max-w-6xl mx-auto">
      {/* Breadcrumb + heading */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link to="/courses" className="text-sm text-indigo-500 hover:text-indigo-700 transition">Programmes</Link>
            <span className="text-gray-300 text-sm">›</span>
            <span className="text-sm text-gray-500">Professional Excellence</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Professional Excellence Programme</h1>
          <p className="text-gray-500 mt-1 text-sm max-w-2xl">
            Industry-aligned 100-hour certification courses designed to fast-track your career through real-world skills, cutting-edge tools, and portfolio-ready projects.
          </p>
        </div>
        <Link to="/courses" className="flex-shrink-0 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition">
          ← Back
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Certifications', value: professionalCourses.length },
          { label: 'Hours Each', value: '100' },
          { label: 'Career Roles', value: '25+' },
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-xl px-5 py-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-indigo-600">{stat.value}</div>
            <div className="text-xs text-gray-500 mt-0.5 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Audience filter */}
      <div className="flex flex-wrap gap-2 mb-5">
        {audienceFilters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all duration-200 ${
              filter === f
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
            }`}
          >
            {f}
            {f !== 'All' && (
              <span className={`ml-1.5 text-xs ${filter === f ? 'opacity-70' : 'text-gray-400'}`}>
                ({professionalCourses.filter(c => c.audience.includes(f)).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
        <table className="w-full text-sm border-collapse bg-white">
          <thead>
            <tr className="bg-indigo-600 text-white text-left">
              <th className="px-4 py-3 font-semibold text-center w-12">NO.</th>
              <th className="px-4 py-3 font-semibold">CERTIFICATION<br /><span className="font-normal text-indigo-200 text-xs">(100 HOURS)</span></th>
              <th className="px-4 py-3 font-semibold text-center">PRIMARY<br />AUDIENCE</th>
              <th className="px-4 py-3 font-semibold">CAREER ROLES</th>
              <th className="px-4 py-3 font-semibold">CORE TECHNOLOGIES &amp; TOPICS</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((course, idx) => (
              <tr
                key={course.no}
                className={`border-t border-gray-100 align-top ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'} hover:bg-indigo-50/30 transition-colors duration-150`}
              >
                {/* No */}
                <td className="px-4 py-4 text-center">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs">
                    {course.no}
                  </span>
                </td>

                {/* Certification */}
                <td className="px-4 py-4">
                  <p className="font-semibold text-gray-800 leading-snug">{course.title}</p>
                </td>

                {/* Audience */}
                <td className="px-4 py-4 text-center">
                  <div className="flex flex-col items-center gap-1">
                    {course.audience.map((a, i) => (
                      <span key={i} className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-700 whitespace-nowrap">
                        {a}
                      </span>
                    ))}
                  </div>
                </td>

                {/* Career Roles */}
                <td className="px-4 py-4">
                  <ul className="space-y-1">
                    {course.careerRoles.map((role, i) => (
                      <li key={i} className="flex items-start gap-1.5 text-gray-700">
                        <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                        {role}
                      </li>
                    ))}
                  </ul>
                </td>

                {/* Technologies */}
                <td className="px-4 py-4">
                  <div className="flex flex-wrap gap-1.5">
                    {course.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-0.5 bg-gray-100 border border-gray-200 text-gray-600 rounded-md font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400 bg-white">
            <p className="font-medium">No courses for this audience filter.</p>
          </div>
        )}
      </div>
    </section>
  )
}
