import React from "react";
import {Routes,Route } from "react-router-dom"
import "./index.css"
import Navbar from "./components/Navbar";
import HomePage from "./Page/HomePage";
import Application from "./Page/Application";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Dashboard from "./Page/Dashboard";
import Register from "./Page/Register";
import Login from "./Page/Login";

function App(){
  return(
    <>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Dashboard/>}/>
        <Route path="/auth/register" element={<Register/>}/>
        <Route path="/auth/login" element={<Login/>}/>
        <Route path="/home" element={<HomePage/>}/>
        <Route path="/jobApplications/:id" element={<Application/>}/>
      </Routes>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover />
    </>
  )
}
export default App