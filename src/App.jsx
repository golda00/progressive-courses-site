import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { Home } from './components/Home'
import { CourseList } from './components/CourseList'
import { CourseDetail } from './components/CourseDetail'
import { Admin } from './components/Admin'
import { Departments } from './components/Departments'
import { Subscription } from "./components/Subscription";
import { BTech } from './components/BTech'
import { MCA } from './components/MCA'
import { MBA } from './components/MBA'
import { AI } from './components/AI'
import { DepartmentsOverview } from './components/DepartmentsOverview'
import { RegularCourses } from './components/RegularCourses'
import { AdvancedCourses } from './components/AdvancedCourses'
import { FinishedProjects } from './components/FinishedProjects'
import { Notes } from './components/Notes'
import { OtherCourses } from './components/OtherCourses'
import { AcademicMastery } from './components/AcademicMastery'
import { ProfessionalExcellence } from './components/ProfessionalExcellence'
import { TechPool } from './components/TechPool'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          {/* ✅ Logo-only (no circle) */}
          <Link to="/" className="flex items-center gap-4">
            <img src="/logo.png" alt="GP3 Cloud Innovations logo" className="h-14 w-auto" />
            <div>
              <div className="font-semibold text-lg">GP3 Cloud Innovations (OPC) Private Limited</div>
              <div className="text-xs text-gray-500"></div>
            </div>
          </Link>

        
          <nav className="flex gap-4 items-center">
  <Link to="/" className="text-sm text-indigo-600 transition-all duration-300 hover:text-indigo-800 hover:-translate-y-1 inline-block">Home</Link>
  <Link to="/courses" className="text-sm transition-all duration-300 hover:text-indigo-600 hover:-translate-y-1 inline-block">Programmes</Link>

  <Departments />   {/* ✅ NEW */}

  <Link to="/subscription" className="text-sm transition-all duration-300 hover:text-indigo-600 hover:-translate-y-1 inline-block">Premium</Link>
  <Link to="/admin" className="text-sm text-red-600 transition-all duration-300 hover:text-red-800 hover:-translate-y-1 inline-block">Admin</Link>
</nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<CourseList />} />
          <Route path="/courses/explore" element={<OtherCourses />} />
          <Route path="/courses/academic-mastery" element={<AcademicMastery />} />
          <Route path="/courses/professional-excellence" element={<ProfessionalExcellence />} />
          <Route path="/courses/tech-pool" element={<TechPool />} />
          <Route path="/courses/regular" element={<RegularCourses />} />
          <Route path="/courses/advanced" element={<AdvancedCourses />} />
          <Route path="/course/:stream/:id" element={<CourseDetail />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/subscription" element={<Subscription />} />
          <Route path="/notes" element={<Notes />} />
          <Route path="/finished-projects" element={<FinishedProjects />} />
          <Route path="/departments" element={<DepartmentsOverview />} />
          <Route path="/departments/btech" element={<BTech />} />
<Route path="/departments/mca" element={<MCA />} />
<Route path="/departments/mba" element={<MBA />} />
<Route path="/departments/ai" element={<AI />} />

        </Routes>
      </main>

      <footer className="text-center text-sm text-gray-500 py-6">
        © {new Date().getFullYear()} GP3 Cloud Innovations (OPC) Private Limited • Built for Students & Institutions
      </footer>
    </div>
  )
}
