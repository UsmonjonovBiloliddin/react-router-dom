import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Main/Navbar/Navbar'
import About from './Pages/About/About'
import Home from './Pages/Home/Home'
import Service from './Pages/Service/Service'

function App() {

  return(
   <BrowserRouter>
   <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/About' element={<About/>}/>
      <Route path='/Service' element={<Service/>}/>
    </Routes>
    
   </BrowserRouter>
  )
}

export default App
