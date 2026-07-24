import React from 'react'
import { Link } from 'react-router-dom'

export function Notes() {
  const notesList = [
    {
      topic: "Data Science, ML & AI using Python",
      filename: "/python datascience.pdf",
      description: "Comprehensive study material covering Data Science, Machine Learning, and Artificial Intelligence concepts using Python."
    },
    {
      topic: "Agentic AI — Foundations & Applications",
      filename: "/Agentic-EBOOK.pdf",
      description: "Explore the world of Agentic AI systems — autonomous agents, multi-agent frameworks, and real-world deployment patterns."
    },
    {
      topic: "Autonomous AI Systems",
      filename: "/AutonomousAi_Ebook.pdf",
      description: "Deep dive into autonomous AI architectures, self-learning systems, and intelligent decision-making pipelines."
    },
    {
      topic: "Microsoft Edge & Browser Technologies",
      filename: "/Edge.pdf",
      description: "Study guide covering Microsoft Edge features, browser internals, web standards, and modern browsing technologies."
    },
    {
      topic: "Microsoft Excel — Complete Guide",
      filename: "/Excel.pdf",
      description: "End-to-end Excel mastery from fundamentals to advanced functions, Power Query, pivot tables, and data analysis."
    },
    {
      topic: "Flutter — Cross-Platform App Development",
      filename: "/Flutter-EBOOK.pdf",
      description: "Build beautiful cross-platform mobile applications using Flutter and Dart — from UI components to state management."
    },
    {
      topic: "Generative AI — Concepts & Applications",
      filename: "/GEN_AI.pdf",
      description: "An in-depth guide to Generative AI, covering LLMs, prompt engineering, image generation, and real-world AI applications."
    },
    {
      topic: "MERN Stack — Full Stack Development",
      filename: "/MERN-EBOOK.pdf",
      description: "Build full-stack web applications using MongoDB, Express.js, React, and Node.js with hands-on project examples."
    },
    {
      topic: "Power BI — Data Visualization & Analytics",
      filename: "/Power_BI.pdf",
      description: "Master Power BI for business intelligence — dashboards, DAX formulas, data modelling, and interactive reporting."
    },
    {
      topic: "React Native — Mobile App Development",
      filename: "/React_Native.pdf",
      description: "Create cross-platform mobile apps using React Native — components, navigation, APIs, and app deployment."
    },
    {
      topic: "Robotics — Fundamentals & Engineering",
      filename: "/_Robotics.pdf",
      description: "Introduction to robotics engineering — sensors, actuators, control systems, ROS, and autonomous robot design."
    },
    {
      topic: "Blockchain & Web3 Development",
      filename: "/__Blockchain_and_Web3_Development.pdf",
      description: "Comprehensive guide to Blockchain technology, smart contracts, Solidity, DeFi, NFTs, and Web3 application development."
    },
    {
      topic: "Advanced Full Stack Development",
      filename: "/adv full stack.pdf",
      description: "Advanced concepts in full stack development — microservices, authentication, DevOps integration, and scalable architecture."
    },
    {
      topic: "Tableau — Data Visualization",
      filename: "/tableau_.pdf",
      description: "Complete Tableau guide covering data connections, calculated fields, dashboards, storytelling, and visual analytics best practices."
    },
  ]

  return (
    <section className="bg-white p-6 md:p-12 rounded shadow mt-6 max-w-4xl mx-auto min-h-[60vh]">
      <div className="flex items-center justify-between mb-8 border-b pb-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Course Notes & Study Material</h1>
          <p className="text-sm text-gray-500 mt-1">{notesList.length} notebooks available • Premium Access</p>
        </div>
        <Link to="/subscription" className="text-sm font-medium text-indigo-600 hover:text-indigo-800 transition">← Back to Premium</Link>
      </div>

      <div className="space-y-6">
        {notesList.map((note, idx) => (
          <div key={idx} className="flex flex-col md:flex-row md:items-center justify-between p-6 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition bg-gray-50">
            <div className="mb-4 md:mb-0">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-200 rounded-full px-2.5 py-0.5">
                  #{idx + 1}
                </span>
                <h2 className="text-xl font-semibold text-gray-800">{note.topic}</h2>
              </div>
              <p className="text-sm text-gray-600 mt-2 max-w-xl">{note.description}</p>
            </div>
            <a
              href={note.filename}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-medium rounded hover:bg-indigo-700 transition shadow"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              View PDF
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
