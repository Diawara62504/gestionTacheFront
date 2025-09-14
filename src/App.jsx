import React from 'react'
import Task from './pages/Task'
import Membre from "./pages/Membre"
import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom"
import NavBar from './components/NavBar'
import Login from './components/user/Login'
import Register from './components/user/Register'

export default function App() {
  return (
    <div>
      <BrowserRouter>
      <NavBar/>
      <Routes>
        <Route path="/" element={<Navigate to="/Login" />} />
        <Route path='Task' element={<Task/>}></Route>
        <Route path='Membre' element={<Membre/>}></Route>
        <Route path='Login' element={<Login/>}></Route>
        <Route path='Register' element={<Register/>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}
