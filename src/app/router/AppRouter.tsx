import { BrowserRouter, Route, Routes } from 'react-router'

import { NotFoundPage } from '@/app/pages/not-found'
import { GuestRoute, LoginPage } from '@/modules/auth'
import { HomePage } from '@/modules/home'

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<HomePage />} />
        {/* Rutas de invitado: solo sin sesión, sin layout */}
        <Route element={<GuestRoute />}>
          <Route path="login" element={<LoginPage />} />
        </Route>

        {/* 404 sin layout. El AppErrorBoundary global de AppProviders cubre todas las rutas. */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
