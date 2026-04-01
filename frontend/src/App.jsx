import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from "react-toastify";


import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AddStudent from './pages/AddStudent';
import EditStudent from './pages/EditStudent';


export default function App(){
 return (
  <BrowserRouter>
  
  <Navbar />

  <ToastContainer position='top-right' autoClose={3000} />

  <Routes>
    <Route path="/login" element={<Login />} />
    <Route path='/register' element={<Register />}/>

    <Route path='/' element={
      <ProtectedRoute><Dashboard /></ProtectedRoute>
    }
    />
    <Route path='/add' element={
      <ProtectedRoute><AddStudent /></ProtectedRoute>
    } />

    <Route path='/edit/:id' element={
      <ProtectedRoute><EditStudent/></ProtectedRoute>
    } />

  </Routes>
  </BrowserRouter>
 )
};