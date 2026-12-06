import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Registration from './Registration'
import Login from './Login'
import Contact from './Contact'

import './style.css'
import Demo1 from '../apidemo/Demo1'
import Demo2 from '../apidemo/Demo2'
import Demo3 from '../apidemo/Demo3'
import Demo4 from '../apidemo/Demo4'
import DemoLocal from '../storagedemo/DemoLocal'
import DemoSession from '../storagedemo/DemoSession'

export default function NavBar() {
  return (
    <div>

      <nav>

       <Link to="/">Home</Link>
       <Link to="about">About</Link>
       <Link to="reg">Registration</Link>
       <Link to="login">Login</Link>
       <Link to="contact">Contact</Link>

       <Link to="/demo1">API Demo 1</Link>
       <Link to="/demo2">API Demo 2</Link>
       <Link to="/demo3">API Demo 3</Link>
       <Link to="/demo4">API Demo 4</Link>

       <Link to="/demolocal">Local Storage Demo</Link>
       <Link to="/demosession">Session Storage Demo</Link>

      </nav>
    
      <Routes>

       <Route path="/" element={<Home/>}/>
       <Route path="/about" element={<About/>}/>
       <Route path="/reg" element={<Registration/>}/>
       <Route path="/login" element={<Login/>}/>
       <Route path="contact" element={<Contact/>}/>


       <Route path='/demo1' element={<Demo1/>}/>
       <Route path='/demo2' element={<Demo2/>}/>
       <Route path='/demo3' element={<Demo3/>}/>
       <Route path='/demo4' element={<Demo4/>}/>


      <Route path="/demolocal" element={<DemoLocal/>}/>
      <Route path="/demosession" element={<DemoSession/>}/>

      </Routes>



    </div>
  )
}
