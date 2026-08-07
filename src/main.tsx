import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Layouts
import { Layout } from './components/layout/Layout'
import { DashboardLayout } from './components/layout/DashboardLayout'

// Public Pages
import { Home } from './pages/Home'
import { Buy } from './pages/Buy'
import { Rent } from './pages/Rent'
import { PropertyDetails } from './pages/PropertyDetails'
import { PropertyTypePage } from './pages/PropertyTypePage'
import { About } from './pages/About'
import { Services } from './pages/Services'
import { Contact } from './pages/Contact'

// Dashboard Pages
import { DashboardOverview } from './pages/dashboard/Overview'
import { ManageProperties } from './pages/dashboard/ManageProperties'
import { PropertyForm } from './pages/dashboard/PropertyForm'
import { ClientRequests } from './pages/dashboard/ClientRequests'
import { Messages } from './pages/dashboard/Messages'
import { DashboardSettings } from './pages/dashboard/Settings'

import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.DEV ? '/' : '/imobilie'}>
      <Routes>
        {/* Public site */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="buy" element={<Buy />} />
          <Route path="rent" element={<Rent />} />
          <Route path="type/:slug" element={<PropertyTypePage />} />
          <Route path="property/:id" element={<PropertyDetails />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        {/* Dashboard (admin) */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardOverview />} />
          <Route path="properties" element={<ManageProperties />} />
          <Route path="properties/add" element={<PropertyForm />} />
          <Route path="properties/edit/:id" element={<PropertyForm />} />
          <Route path="requests" element={<ClientRequests />} />
          <Route path="messages" element={<Messages />} />
          <Route path="settings" element={<DashboardSettings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
