import { QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { useAuthSessionStore } from '@/modules/auth'
import { createTestQueryClient } from '@/test/render'

import { AppRouter } from './AppRouter'

// AppRouter trae su propio BrowserRouter: la ruta se fija con window.history.
function renderAt(path: string) {
  window.history.replaceState(null, '', path)
  return render(
    <QueryClientProvider client={createTestQueryClient()}>
      <AppRouter />
    </QueryClientProvider>,
  )
}

const login = () =>
  useAuthSessionStore.getState().login('token', { id: '1', name: 'Ana', email: 'ana@example.com' })

describe('AppRouter', () => {
  it('/ muestra el hero público sin iniciar sesión', () => {
    renderAt('/')

    expect(
      screen.getByRole('heading', { name: 'Los cuentos más hermosos los cuentas tú.' }),
    ).toBeInTheDocument()
    expect(window.location.pathname).toBe('/')
    expect(screen.getByRole('navigation', { name: 'Navegación principal' })).toBeInTheDocument()
  })

  it('/login sigue mostrando el acceso de invitados sin MainLayout', () => {
    renderAt('/login')

    expect(screen.getByRole('heading', { name: 'Iniciar sesión' })).toBeInTheDocument()
    expect(screen.queryByRole('main')).not.toBeInTheDocument()
  })

  it('una ruta inexistente muestra la 404 sin MainLayout', () => {
    renderAt('/no-existe')

    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument()
    expect(screen.queryByRole('main')).not.toBeInTheDocument()
  })

  it('con sesión, / también muestra el hero público', () => {
    login()
    renderAt('/')

    expect(screen.getByRole('main')).toContainElement(
      screen.getByRole('heading', { name: 'Los cuentos más hermosos los cuentas tú.' }),
    )
  })

  it('con sesión, /login redirige a /', async () => {
    login()
    renderAt('/login')

    expect(
      await screen.findByRole('heading', { name: 'Los cuentos más hermosos los cuentas tú.' }),
    ).toBeInTheDocument()
    expect(window.location.pathname).toBe('/')
  })
})
