import React from 'react'
import { Link } from 'react-router-dom'

export function Notes() {
  const notesList = [
    {
      topic: "DataScience and ML, AI using Python",
      filename: "/DataScience_ML_AI_Python_Notes.pdf",
      description: "Comprehensive study material covering Data Science, Machine Learning, and Artificial Intelligence concepts in Python."
    }
  ]

  return (
    <section className="bg-white p-6 md:p-12 rounded shadow mt-6 max-w-4xl mx-auto min-h-[60vh]">
      <div className="flex items-center justify-between mb-8 border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-800">Course Notes & Study Material</h1>
        <Link to="/subscription" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition">← Back to Premium</Link>
      </div>
      
      <div className="space-y-6">
        {notesList.map((note, idx) => (
          <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-6 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition bg-gray-50">
            <div className="mb-4 md:mb-0">
              <h2 className="text-xl font-semibold text-gray-800">{note.topic}</h2>
              <p className="text-sm text-gray-600 mt-2 max-w-xl">{note.description}</p>
            </div>
            <a 
              href={note.filename} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex-shrink-0 px-6 py-3 bg-indigo-600 text-white font-medium rounded hover:bg-indigo-700 transition shadow"
            >
              View PDF
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
