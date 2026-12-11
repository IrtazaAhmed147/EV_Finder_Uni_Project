import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Register from './pages/auth/Register'
import Login from './pages/auth/Login'
import CustomerHome from './pages/customer-pages/CustomerHome'
import ServiceDetails from './pages/customer-pages/ServiceDetails'
import ProviderDashboard from './pages/provider-pages/ProviderDashboard'

function App() {
  const [count, setCount] = useState(0)

  return (
     <Routes>
      {/* Public pages */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Customer pages (navbar wala layout) */}
      {/* <Route element={<CustomerLayout />}> */}
        <Route path="/services" element={<CustomerHome />} />
        <Route path="/services/:id" element={<ServiceDetails />} />
      {/* </Route> */}

      {/* Provider pages (sidebar wala layout har page ke andar hai) */}
      <Route path="/provider/dashboard" element={<ProviderDashboard />} />
      {/* <Route path="/provider/add-service" element={<AddService />} /> */}

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
