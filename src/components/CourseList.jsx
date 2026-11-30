import React from 'react'
import { Link } from 'react-router-dom'

const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
)

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
)

const CompassIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.4} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6-10l6-3m0 13l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4" />
  </svg>
)

const HorizonBubblesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <circle cx="8" cy="10" r="4.5" strokeWidth={1.4} />
    <circle cx="17" cy="7.5" r="3" strokeWidth={1.4} />
    <circle cx="16.5" cy="16.5" r="3.5" strokeWidth={1.4} />
    <circle cx="7.5" cy="18" r="2" strokeWidth={1.4} />
  </svg>
)

export function CourseList() {
  const programmes = [
    {
      title: "Academic Mastery Programme",
      link: "/courses/academic-mastery",
      badge: "Structured Learning",
      desc: "Semester-aligned add-on courses for B.Tech and Arts & Science streams — build deep academic knowledge with industry-ready skills.",
      icon: <BookIcon />,
      accentColor: "indigo",
      comingSoon: false,
    },
    {
      title: "Professional Excellence Programme",
      link: "/courses/professional-excellence",
      badge: "Career-Ready",
      desc: "10 industry-aligned 100-hour certification courses — from AI Engineering to DevOps, Cybersecurity, and more. Built to fast-track your career.",
      icon: <StarIcon />,
      accentColor: "violet",
      comingSoon: false,
    },
    {
      title: "DeepTech Horizon Pool",
      link: "/courses/tech-pool",
      badge: "2026–2027 Tech Pool",
      desc: "Explore 10 interactive domain bubbles flooded with cutting-edge topics — progressing from Scratch to High-End across Full-Stack, ML, Frontier AI, Cloud, Mobile, Cybersecurity, UI/UX & CAD, Blockchain & more.",
      icon: <HorizonBubblesIcon />,
      accentColor: "emerald",
      comingSoon: false,
    },
    {
      title: "Explore Open Learning Paths",
      link: "/courses/explore",
      badge: "All Courses",
      desc: "Browse our full catalogue of Regular and Advanced programmes — foundational skills to specialization tracks, all in one place.",
      icon: <CompassIcon />,
      accentColor: "sky",
      comingSoon: false,
    },
  ]

  const accentMap = {
    indigo: {
      border: "hover:border-indigo-400",
      text: "text-indigo-600",
      badge: "bg-indigo-50 border-indigo-200 text-indigo-500",
      arrow: "text-indigo-600",
    },
    violet: {
      border: "hover:border-violet-400",
      text: "text-violet-600",
      badge: "bg-violet-50 border-violet-200 text-violet-500",
      arrow: "text-violet-600",
    },
    emerald: {
      border: "hover:border-emerald-400",
      text: "text-emerald-600",
      badge: "bg-emerald-50 border-emerald-200 text-emerald-600",
      arrow: "text-emerald-600",
    },
    sky: {
      border: "hover:border-sky-400",
      text: "text-sky-600",
      badge: "bg-sky-50 border-sky-200 text-sky-500",
      arrow: "text-sky-600",
    },
  }

  return (
    <section>
      <h1 className="text-3xl font-bold mb-3 text-center text-gray-800">Programmes</h1>
      <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto text-sm">
        Choose a programme pathway below to explore curated syllabi, structured modules, and available tracks.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {programmes.map((p, i) => {
          const accent = accentMap[p.accentColor]
          return (
            <Link
              key={i}
              to={p.link}
              className={`group relative flex flex-col p-7 bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-xl ${accent.border} transform hover:-translate-y-1 transition-all duration-300`}
            >
              {p.comingSoon && (
                <span className="absolute top-4 right-4 text-xs font-semibold bg-amber-100 text-amber-600 border border-amber-200 rounded-full px-2 py-0.5">
                  Coming Soon
                </span>
              )}

              {/* Icon */}
              <div className={`${accent.text} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                {p.icon}
              </div>

              {/* Badge */}
              <span className={`self-start text-xs font-semibold uppercase tracking-wider border rounded-full px-3 py-0.5 mb-3 ${accent.badge}`}>
                {p.badge}
              </span>

              {/* Title */}
              <h3 className="text-lg font-bold text-gray-800 mb-2 leading-snug">{p.title}</h3>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-relaxed flex-1">{p.desc}</p>

              {/* CTA */}
              <div className={`mt-5 text-sm font-semibold flex items-center gap-1 group-hover:gap-2 transition-all duration-200 ${accent.arrow}`}>
                {p.comingSoon ? 'Learn More' : 'Browse Now'}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
