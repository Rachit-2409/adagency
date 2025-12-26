import {  useEffect, useRef, useState } from "react"
import Navbar from "./Components/Navbar"
import Hero from "./Components/Hero"
import TustedBy from "./Components/TustedBy"
import Services from "./Components/Services"
import Ourworks from "./Components/Ourworks"
import Ourteam from "./Components/Ourteam"
import Contactus from "./Components/Contactus"
import Footer from "./Components/Footer"
Footer
function App() {
  
 const [theme, settheme] = useState(localStorage.getItem('theme') ? localStorage.getItem("theme") : 'light')
 const outlineRef = useRef(null);
const dotRef = useRef(null);

const mouse = useRef({ x: 0, y: 0 });
const position = useRef({ x: 0, y: 0 });

useEffect(() => {
  const handleMouseMove = (e) => {
    mouse.current.x = e.clientX;
    mouse.current.y = e.clientY;
  };

  document.addEventListener("mousemove", handleMouseMove);

  const animate = () => {
    position.current.x += (mouse.current.x - position.current.x) * 0.1;
    position.current.y += (mouse.current.y - position.current.y) * 0.1;

    if (dotRef.current && outlineRef.current) {
      dotRef.current.style.transform = `translate3d(${mouse.current.x - 6}px, ${mouse.current.y - 6}px, 0)`;

      outlineRef.current.style.transform = `translate3d(${position.current.x - 20}px, ${position.current.y - 20}px, 0)`;
    }

    requestAnimationFrame(animate);
  };

  animate();

  return () => {
    document.removeEventListener("mousemove", handleMouseMove);
  };
}, []);



  return (
    <>
    <div className="dark:bg-black relative">

     <Navbar theme={theme} settheme={settheme}/>
     <Hero/>
      <TustedBy/>
      <Services/>
      <Ourworks/>
      <Ourteam/>
      <Contactus/>
      <Footer theme={theme}/>



      <div ref={outlineRef} className="h-10 w-10 top-0 left-0 fixed rounded-full border border-primary pointer-events-none z-9999">
      </div>

      <div ref={dotRef} className="fixed top-0 left-0 h-3 w-3 rounded-full bg-primary pointer-events-none z-9999">

      </div>
    </div>
    </>
  )
}

export default App
