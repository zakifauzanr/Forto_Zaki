import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import Main from './page/Main'
import Navbars from './component/molecul/Navbars'
import Project from './page/Project'
import Footers from './component/molecul/Footers'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from 'react'
import { AnimatePresence, motion } from "framer-motion";
import Experience from './page/Experience'
import ProjectDetail from './page/ProjectDetail'


function App() {
  const pageTransition = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    // Wait for the route transition to mount the target page before scrolling.
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 600);
    return () => clearTimeout(timer);
  }, [location.pathname, location.hash]);

  return (
    <div className='min-h-screen w-full overflow-x-clip bg-mist text-ink'>
      <Navbars/>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path='/' element={ <motion.div {...pageTransition} transition={{ duration: 0.4 }}><Main/></motion.div> }/>
          <Route path='/all-project' element={<motion.div {...pageTransition} transition={{ duration: 0.4 }}><Project/></motion.div>}/>
          <Route path='/experience' element={<motion.div {...pageTransition} transition={{ duration: 0.4 }}><Experience/></motion.div>}/>
          <Route path='/project/:id' element={<motion.div {...pageTransition} transition={{ duration: 0.4 }}><ProjectDetail/></motion.div>}/>
        </Routes>
      </AnimatePresence>
      <Footers/>
    </div>
  )
}

export default App
