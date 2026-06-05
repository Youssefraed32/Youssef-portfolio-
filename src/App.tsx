import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/context/AuthContext'
import ProtectedRoute from '@/components/ProtectedRoute'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Statement from '@/components/sections/Statement'
import Projects from '@/components/sections/Projects'
import Experience from '@/components/sections/Experience'
import Education from '@/components/sections/Education'
import Skills from '@/components/sections/Skills'
import Certifications from '@/components/sections/Certifications'
import Contact from '@/components/sections/Contact'
import BlogIndex from '@/pages/BlogIndex'
import BlogPost from '@/pages/BlogPost'
import AdminLogin from '@/pages/AdminLogin'
import AdminDashboard from '@/pages/AdminDashboard'
import AdminPostNew from '@/pages/AdminPostNew'
import AdminPostEdit from '@/pages/AdminPostEdit'
import AdminHero from '@/pages/admin/AdminHero'
import AdminAbout from '@/pages/admin/AdminAbout'
import AdminStatement from '@/pages/admin/AdminStatement'
import AdminContact from '@/pages/admin/AdminContact'
import AdminProjects from '@/pages/admin/AdminProjects'
import AdminProjectForm from '@/pages/admin/AdminProjectForm'
import AdminExperience from '@/pages/admin/AdminExperience'
import AdminExperienceForm from '@/pages/admin/AdminExperienceForm'
import AdminEducation from '@/pages/admin/AdminEducation'
import AdminEducationForm from '@/pages/admin/AdminEducationForm'
import AdminSkills from '@/pages/admin/AdminSkills'
import AdminSkillForm from '@/pages/admin/AdminSkillForm'
import AdminCertifications from '@/pages/admin/AdminCertifications'
import AdminCertificationForm from '@/pages/admin/AdminCertificationForm'

function Portfolio() {
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.substring(1)
      setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Statement />
        <Projects />
        <Experience />
        <Education />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />

          <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected admin routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/posts/new" element={<AdminPostNew />} />
            <Route path="/admin/posts/:id/edit" element={<AdminPostEdit />} />

            {/* Single-row section editors */}
            <Route path="/admin/hero" element={<AdminHero />} />
            <Route path="/admin/about" element={<AdminAbout />} />
            <Route path="/admin/statement" element={<AdminStatement />} />
            <Route path="/admin/contact" element={<AdminContact />} />

            {/* Projects */}
            <Route path="/admin/projects" element={<AdminProjects />} />
            <Route path="/admin/projects/new" element={<AdminProjectForm />} />
            <Route path="/admin/projects/:id/edit" element={<AdminProjectForm />} />

            {/* Experience */}
            <Route path="/admin/experience" element={<AdminExperience />} />
            <Route path="/admin/experience/new" element={<AdminExperienceForm />} />
            <Route path="/admin/experience/:id/edit" element={<AdminExperienceForm />} />

            {/* Education */}
            <Route path="/admin/education" element={<AdminEducation />} />
            <Route path="/admin/education/new" element={<AdminEducationForm />} />
            <Route path="/admin/education/:id/edit" element={<AdminEducationForm />} />

            {/* Skills */}
            <Route path="/admin/skills" element={<AdminSkills />} />
            <Route path="/admin/skills/new" element={<AdminSkillForm />} />
            <Route path="/admin/skills/:id/edit" element={<AdminSkillForm />} />

            {/* Certifications */}
            <Route path="/admin/certifications" element={<AdminCertifications />} />
            <Route path="/admin/certifications/new" element={<AdminCertificationForm />} />
            <Route path="/admin/certifications/:id/edit" element={<AdminCertificationForm />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
