import { BrowserRouter, Route, Routes } from "react-router-dom";
import Register from './components/Register'
import Login from "./components/Login";
import Home from "./components/Home";
import Verify from './components/Verify';
import DashVerifyRequist from "./components/DashVerifyRequist";
import Sidebar from './components/Sidebar'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path = '/register' element={<Register />} />
        <Route path = '/login' element={<Login />} />
        <Route path = '/home' element={<Home />} />
        <Route path = '/verify' element={<Verify />} />
        <Route path = '/dashverifyrequist' element={<DashVerifyRequist />} />
        <Route path = '/Sidebar' element={<Sidebar />} />
      </Routes>
      
    </BrowserRouter>
  )
}

export default App
