import React, { useState } from "react";
import { Link } from "react-router-dom";

export function Departments() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="text-sm flex items-center gap-1 transition-all duration-300 hover:text-indigo-600 hover:-translate-y-1"
      >
        Departments
        <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white border rounded shadow">
          <Link to="/departments/btech" className="block px-4 py-2 hover:bg-gray-100 transition-colors">BTech</Link>
          <Link to="/departments/mca" className="block px-4 py-2 hover:bg-gray-100 transition-colors">BCA/MCA</Link>
          <Link to="/departments/mba" className="block px-4 py-2 hover:bg-gray-100 transition-colors">MBA</Link>
          <Link to="/departments/ai" className="block px-4 py-2 hover:bg-gray-100 transition-colors">AI</Link>
        </div>
      )}
    </div>
  );
}