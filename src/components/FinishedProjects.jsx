import React from 'react'
import { Link } from 'react-router-dom'

export function FinishedProjects(){
  const projects = [
    { title: "E-Commerce Web Application", category: "Web Development", githubUrl: "https://github.com/your-company/ecommerce-demo" },
    { title: "Student Management System", category: "Full Stack", githubUrl: "https://github.com/your-company/student-management" },
    { title: "AI Image Analyzer", category: "Machine Learning", githubUrl: "https://github.com/your-company/ai-image-analyzer" },
    { title: "Inventory Tracker App", category: "Mobile App", githubUrl: "https://github.com/your-company/inventory-app" },
  ]

  return (
    <section>
      <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 max-w-4xl mx-auto px-4 mt-8">
        <h2 className="text-3xl font-bold text-gray-800">Finished Projects</h2>
        <Link to="/subscription" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition">← Back to Premium</Link>
      </div>
      <div className="space-y-4 max-w-4xl mx-auto px-4">
        <p className="text-gray-600 mb-6 font-medium">Explore demo projects and source code repositories for various program topics.</p>
        {projects.map((p, i) => (
          <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-6 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md hover:border-indigo-400 transition-all duration-300">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-semibold text-gray-800">{p.title}</h3>
              <p className="text-sm text-gray-500 mt-1">Topic / Stack: {p.category}</p>
            </div>
            <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold rounded-md hover:bg-gray-800 transition shadow">
              View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
