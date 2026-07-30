import { useEffect } from "react"
import { Navigate, Route, Routes, useLocation } from "react-router-dom"
import Landing from "./routes/Landing"
import Projects from "./routes/Projects"
import ServicesPage from "./routes/ServicesPage"
import About from "./routes/About"
import Contact from "./routes/Contact"

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ block: "start" })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
