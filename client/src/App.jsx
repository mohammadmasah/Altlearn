import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Register from './components/register'
import Login from "./components/Login";
import Home from "./components/Home";
import AdminDashboard from "./components/AdminDashboard";
import StudentDashboard from "./components/StudentDashboard";
import DashVerifyRequist from "./components/DashVerifyRequist";
import Courses from './components/Courses'
import Lesson from './components/Lesson'

import Verify from './components/Verify';

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/home' element={<Home />} />
        <Route path='/verify' element={<Verify />} />

        <Route path="/admin/dashboard" element={
          <ProtectedRoute requiredRole="admin">
            
            <AdminDashboard />
          </ProtectedRoute>
        } />

        <Route path="/admin/DashVerifyRequist" element={
          <ProtectedRoute requiredRole="admin">
            <DashVerifyRequist />
          </ProtectedRoute>
        } />


        <Route path="/admin/sidebar" element={
          <ProtectedRoute requiredRole="admin">
            
            <AdminDashboard />
          </ProtectedRoute>
        } />

        <Route path="/student/dashboard" element={
          <ProtectedRoute requiredRole="student">
            <StudentDashboard />
          </ProtectedRoute>
        } />
        <Route path="/admin/courses" element={
          <ProtectedRoute requiredRole="admin">
            <Courses />
          </ProtectedRoute>
        } />
        <Route path="/admin/courses/:courseId/lessons" element={
          <ProtectedRoute requiredRole="admin">
            <Lesson />
          </ProtectedRoute>
        } />

      </Routes>
      
    </BrowserRouter>
  )
}

export default App
