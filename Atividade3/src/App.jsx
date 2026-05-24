import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Login from '../src/pages/Login'
import Dashboard from '../src/pages/Dashboard'
import NotFound from '../src/pages/NotFound'

import PrivateRoute from '../src/components/PrivateRoute'
import { AuthProvider } from '../src/context/AuthContext'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />

          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App