import Hero from '../components/sections/home/Hero'
import About from '../components/sections/home/About'
import Projects from '../components/sections/home/Projects'
import Freelance from '../components/sections/home/Freelance'
import Contact from '../components/sections/home/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Freelance />
      <Contact />
    </>
  );
}