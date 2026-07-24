import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { btechStreams, artsStreams } from '../data/academicMastery'

// ── Flatten BTech data into table rows ─────────────────────────────────────
const btechRows = []
btechStreams.forEach(stream => {
  stream.semesters.forEach((sem, i) => {
    btechRows.push({
      stream: i === 0 ? stream.stream : null,
      streamRowSpan: i === 0 ? stream.semesters.length : 0,
      careerRoles: i === 0 ? stream.careerRoles : null,
      sem: sem.sem,
      course: sem.course,
      technologies: sem.technologies,
    })
  })
})

// ── Flatten Arts data into table rows ──────────────────────────────────────
const artsRows = []
artsStreams.forEach(stream => {
  stream.tracks.forEach(track => {
    track.semesters.forEach((sem, i) => {
      artsRows.push({
        stream: i === 0 && track === stream.tracks[0] ? stream.stream : null,
        streamRowSpan: track === stream.tracks[0] && i === 0
          ? stream.tracks.reduce((acc, t) => acc + t.semesters.length, 0)
          : 0,
        track: i === 0 ? track.trackName : null,
        trackRowSpan: i === 0 ? track.semesters.length : 0,
        careerRoles: i === 0 ? track.careerRoles : null,
        sem: sem.sem,
        course: sem.course,
        technologies: sem.technologies,
      })
    })
  })
})

// ── BTech Table ────────────────────────────────────────────────────────────
function BtechTable({ filterStream }) {
  const streams = filterStream === 'All'
    ? btechStreams
    : btechStreams.filter(s => s.stream === filterStream)

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
      <table className="w-full text-sm border-collapse bg-white">
        <thead>
          <tr className="bg-indigo-600 text-white text-left">
            <th className="px-4 py-3 font-semibold border-r border-indigo-500 w-32">BTECH STREAM</th>
            <th className="px-4 py-3 font-semibold border-r border-indigo-500 w-16 text-center">SEM</th>
            <th className="px-4 py-3 font-semibold border-r border-indigo-500">
              SEMESTER WISE COURSES
              <span className="block font-normal text-indigo-200 text-xs">(24 Hours per Semester)</span>
            </th>
            <th className="px-4 py-3 font-semibold border-r border-indigo-500">CORE TECHNOLOGIES</th>
            <th className="px-4 py-3 font-semibold">CAREER ROLES</th>
          </tr>
        </thead>
        <tbody>
          {streams.map((stream, si) =>
            stream.semesters.map((sem, i) => (
              <tr
                key={`${si}-${i}`}
                className={`border-t border-gray-100 align-top ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}
              >
                {/* Stream cell — only on first row */}
                {i === 0 && (
                  <td
                    rowSpan={stream.semesters.length}
                    className="px-4 py-4 border-r border-gray-200 align-middle bg-indigo-50"
                  >
                    <div className="flex flex-col items-start gap-1.5">
                      <span className="font-bold text-indigo-700 text-sm">{stream.stream}</span>
                      <span className="text-xs text-gray-400 leading-snug">{stream.fullName}</span>
                    </div>
                  </td>
                )}

                {/* Semester */}
                <td className="px-4 py-4 border-r border-gray-100 text-center">
                  <span className="inline-flex items-center justify-center px-2.5 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded-lg">
                    {sem.sem}
                  </span>
                </td>

                {/* Course */}
                <td className="px-4 py-4 border-r border-gray-100">
                  <p className="font-semibold text-gray-800 leading-snug">{sem.course}</p>
                </td>

                {/* Technologies */}
                <td className="px-4 py-4 border-r border-gray-100">
                  <div className="flex flex-wrap gap-1.5">
                    {sem.technologies.map((tech, j) => (
                      <span key={j} className="text-xs px-2 py-0.5 bg-gray-100 border border-gray-200 text-gray-600 rounded-md font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </td>

                {/* Career Roles — only on first row */}
                {i === 0 && (
                  <td
                    rowSpan={stream.semesters.length}
                    className="px-4 py-4 align-top"
                  >
                    <ul className="space-y-1">
                      {stream.careerRoles.map((role, j) => (
                        <li key={j} className="flex items-start gap-1.5 text-gray-700 text-xs">
                          <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                          {role}
                        </li>
                      ))}
                    </ul>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

// ── Arts Table ─────────────────────────────────────────────────────────────
function ArtsTable({ filterStream }) {
  const streams = filterStream === 'All'
    ? artsStreams
    : artsStreams.filter(s => s.stream === filterStream)

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
      <table className="w-full text-sm border-collapse bg-white">
        <thead>
          <tr className="bg-violet-600 text-white text-left">
            <th className="px-4 py-3 font-semibold border-r border-violet-500 w-24">STREAM</th>
            <th className="px-4 py-3 font-semibold border-r border-violet-500 w-40">CERTIFICATION TRACKS</th>
            <th className="px-4 py-3 font-semibold border-r border-violet-500 w-14 text-center">SEM</th>
            <th className="px-4 py-3 font-semibold border-r border-violet-500">
              COURSE NAME
              <span className="block font-normal text-violet-200 text-xs">(30 Hours)</span>
            </th>
            <th className="px-4 py-3 font-semibold border-r border-violet-500">CORE TECHNOLOGIES</th>
            <th className="px-4 py-3 font-semibold">CAREER ROLES</th>
          </tr>
        </thead>
        <tbody>
          {streams.map((stream, si) =>
            stream.tracks.map((track, ti) =>
              track.semesters.map((sem, i) => {
                const isFirstOfStream = ti === 0 && i === 0
                const totalStreamRows = stream.tracks.reduce((acc, t) => acc + t.semesters.length, 0)
                const isFirstOfTrack = i === 0

                return (
                  <tr
                    key={`${si}-${ti}-${i}`}
                    className={`border-t border-gray-100 align-top ${(ti + i) % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}
                  >
                    {/* Stream */}
                    {isFirstOfStream && (
                      <td rowSpan={totalStreamRows} className="px-4 py-4 border-r border-gray-200 align-middle bg-violet-50">
                        <div className="flex flex-col items-start gap-1">
                          <span className="font-bold text-violet-700 text-sm">{stream.stream}</span>
                          <span className="text-xs text-gray-400 leading-snug">{stream.fullName}</span>
                        </div>
                      </td>
                    )}

                    {/* Track */}
                    {isFirstOfTrack && (
                      <td rowSpan={track.semesters.length} className="px-4 py-4 border-r border-gray-100 align-top bg-violet-50/40">
                        <span className="inline-block text-xs font-semibold text-violet-700 bg-violet-100 border border-violet-200 rounded-lg px-2.5 py-1 leading-snug">
                          {track.trackName}
                        </span>
                      </td>
                    )}

                    {/* Semester */}
                    <td className="px-4 py-4 border-r border-gray-100 text-center">
                      <span className="inline-flex items-center justify-center px-2.5 py-1 bg-violet-100 text-violet-700 text-xs font-bold rounded-lg">
                        {sem.sem}
                      </span>
                    </td>

                    {/* Course */}
                    <td className="px-4 py-4 border-r border-gray-100">
                      <p className="font-semibold text-gray-800 leading-snug">{sem.course}</p>
                    </td>

                    {/* Technologies */}
                    <td className="px-4 py-4 border-r border-gray-100">
                      <div className="flex flex-wrap gap-1.5">
                        {sem.technologies.map((tech, j) => (
                          <span key={j} className="text-xs px-2 py-0.5 bg-gray-100 border border-gray-200 text-gray-600 rounded-md font-medium">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Career Roles — only on first row of track */}
                    {isFirstOfTrack && (
                      <td rowSpan={track.semesters.length} className="px-4 py-4 align-top">
                        <ul className="space-y-1">
                          {track.careerRoles.map((role, j) => (
                            <li key={j} className="flex items-start gap-1.5 text-gray-700 text-xs">
                              <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full bg-violet-400"></span>
                              {role}
                            </li>
                          ))}
                        </ul>
                      </td>
                    )}
                  </tr>
                )
              })
            )
          )}
        </tbody>
      </table>
    </div>
  )
}

// ── Main Component ──────────────────────────────────────────────────────────
export function AcademicMastery() {
  const [activeTab, setActiveTab] = useState('btech')
  const [btechFilter, setBtechFilter] = useState('All')
  const [artsFilter, setArtsFilter] = useState('All')

  const btechFilterOptions = ['All', ...btechStreams.map(s => s.stream)]
  const artsFilterOptions = ['All', ...artsStreams.map(s => s.stream)]

  const tabs = [
    { id: 'btech', label: 'B.Tech Streams', count: btechStreams.length },
    { id: 'arts', label: 'Arts & Science Streams', count: artsStreams.length },
  ]

  return (
    <section className="max-w-6xl mx-auto">
      {/* Breadcrumb + heading */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link to="/courses" className="text-sm text-indigo-500 hover:text-indigo-700 transition">Programmes</Link>
            <span className="text-gray-300 text-sm">›</span>
            <span className="text-sm text-gray-500">Academic Mastery</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Academic Mastery Programme</h1>
          <p className="text-gray-500 mt-1 text-sm max-w-2xl">
            Semester-aligned add-on courses designed to build deep academic knowledge and industry-ready skills — mapped to your stream, track, and semester.
          </p>
        </div>
        <Link to="/courses" className="flex-shrink-0 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition">
          ← Back
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Streams', value: btechStreams.length + artsStreams.length },
          { label: 'Certification Tracks', value: '8+' },
          { label: 'Courses', value: '40+' },
        ].map((stat, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-xl px-5 py-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-indigo-600">{stat.value}</div>
            <div className="text-xs text-gray-500 mt-0.5 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5 p-1 bg-gray-100 rounded-xl w-fit">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-white text-indigo-700 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.label}
            <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${activeTab === tab.id ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-200 text-gray-500'}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* B.Tech */}
      {activeTab === 'btech' && (
        <>
          <div className="flex flex-wrap gap-2 mb-4">
            {btechFilterOptions.map(f => (
              <button
                key={f}
                onClick={() => setBtechFilter(f)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all duration-200 ${
                  btechFilter === f
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <BtechTable filterStream={btechFilter} />
        </>
      )}

      {/* Arts */}
      {activeTab === 'arts' && (
        <>
          <div className="flex flex-wrap gap-2 mb-4">
            {artsFilterOptions.map(f => (
              <button
                key={f}
                onClick={() => setArtsFilter(f)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all duration-200 ${
                  artsFilter === f
                    ? 'bg-violet-600 text-white border-violet-600 shadow-sm'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-violet-300 hover:text-violet-600'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <ArtsTable filterStream={artsFilter} />
        </>
      )}
    </section>
  )
}
