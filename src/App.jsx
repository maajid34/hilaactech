import { Route, Routes } from "react-router-dom"
import Navbar from "./component/header"
import Header from "./component/header"
import Home from "./pages/home"
import About from "./pages/about"
import Service from "./pages/service"
import Contact from "./pages/contact"
import Project from "./pages/project"



function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <Navbar />
    <Routes>
  <Route path='/'  element ={<Home />} />
  <Route path='/about'  element ={<About />} />
  <Route path='/service'  element ={<Service />} />
  <Route path='/project'  element ={<Project />} />
  <Route path='/contact'  element ={<Contact />} />
  

    </Routes>
    
 
    </>
//  
//  
    
   
  )
}

export default App
