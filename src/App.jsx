import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Internship from './components/Internship'
import SampleWorks from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AnimatedBackground from './components/AnimatedBackground'
import ThemeToggle from './components/ThemeToggle'
import './App.css'

function App() {
  return (
    <div className="app">
      <AnimatedBackground />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Internship />
      <SampleWorks />
      <Contact />
      <Footer />
      <ThemeToggle />
    </div>
  )
}

export default App
