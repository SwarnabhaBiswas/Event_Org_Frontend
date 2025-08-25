import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Home from './pages/Home.jsx'
import EventDetails from './pages/EventDetails.jsx'
import EventDashboard from './pages/EventDashboard.jsx'
import EventTickets from './pages/EventTickets.jsx'
import EventPresent from './pages/EventPresent.jsx'
import AddTicket from './pages/AddTicket.jsx'
import GeneratedQR from './pages/GeneratedQR.jsx'
import QRScanner from './pages/QRScanner.jsx'
import AdminList from './pages/AdminList.jsx';

const token = localStorage.getItem('token')

const ProtectedRoute = ({children}) => {
  if (!token) {
    return <Navigate to="/login" replace />
  }
  return children
}

const router = createBrowserRouter([
  { path: '/login', element: <Login /> },
  {
    path: '/',
    element: <ProtectedRoute><App /></ProtectedRoute>,
    children: [
      { index: true, element: <Home /> },
      { path: 'signup', element: <Signup /> },
      { path: 'admins', element: <AdminList /> },
      { path: 'events/:id', element: <EventDetails />, children: [
        { path: 'dashboard', element: <EventDashboard /> },
        { path: 'tickets', element: <EventTickets /> },
        { path: 'present', element: <EventPresent /> },
        { path: 'add-ticket', element: <AddTicket /> },
      ]},
      { path: 'qr/:id', element: <GeneratedQR /> },
      { path: 'scanner', element: <QRScanner /> }
    ]
  }
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
