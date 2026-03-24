import React from "react";
import { Link } from "react-router-dom";

export function Subscription() {
  const features = [
    {
      title: "Internship Program",
      hours: "Course-based",
    },
    {
      title: "Aptitude Training",
      hours: "Supportive",
    },
    {
      title: "Placement Support",
      hours: "Continuous",
    },
    {
      title: "Course Notes & Study Material",
      hours: "DataScience and ML, AI using Python",
      link: "/DataScience_ML_AI_Python_Notes.pdf",
      linkText: "View PDF",
    },
    {
      title: "Tech Talks & Webinars",
      hours: "Bi-weekly",
    },
    {
      title: "Global Certification Pathways",
      hours: "Self-paced",
    },
    {
      title: "Finished Projects",
      hours: "Demo Code & Examples",
      internalRouterLink: "/finished-projects",
      linkText: "View Projects",
    }
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Premium Membership Benefits
        </h1>
        <p className="text-center text-gray-600 mb-10">
          Unlock exclusive advantages for students and institutions through our membership plans.
        </p>

        <div className="space-y-4">
          {features.map((f, i) => (
            <div key={i} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-white border border-gray-200 rounded shadow-sm hover:shadow-md transition">
              <div className="flex items-center gap-4 mb-4 md:mb-0">
                <div className="h-10 w-10 flex-shrink-0 rounded bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">
                  {i + 1}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{f.title}</h3>
                  <p className="text-sm text-gray-500 mt-1">{f.hours} • Premium Access</p>
                </div>
              </div>
              {f.link ? (
                <a href={f.link} target="_blank" rel="noopener noreferrer" className="flex-shrink-0 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded hover:bg-indigo-700 transition">
                  {f.linkText}
                </a>
              ) : f.internalRouterLink ? (
                <Link to={f.internalRouterLink} className="flex-shrink-0 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded hover:bg-indigo-700 transition">
                  {f.linkText}
                </Link>
              ) : (
                <button className="flex-shrink-0 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded hover:bg-indigo-700 transition">
                  View Details
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="px-6 py-2 bg-indigo-800 text-white font-semibold rounded-md hover:bg-indigo-900 transition">
            Subscribe Now
          </button>
        </div>
      </div>
    </section>
  );
}
