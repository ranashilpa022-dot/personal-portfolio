import './App.css'
import Home from './Components/Home/Home'
import Navbar from './Components/Navbar/Navbar'
import About from './Components/About/About';
import Experience from "./Components/Experience/Experience";
import Projects from "./Components/Projects/Projects";
import Contact from "./Components/Contact/Contact";


function App() {
  return (
   <>
     <Navbar/>
     <Home/>
     <About/>
     <Experience/>
     <Projects/>
     <Contact/>
   </>
  );
}

export default App;
