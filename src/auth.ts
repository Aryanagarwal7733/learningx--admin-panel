/**
 * A simple mock authentication store using localStorage.
 * In a real application, this would be replaced with a robust auth provider (e.g., Auth0, Firebase, or a custom backend).
 */

export interface AuthState {
  isAuthenticated: boolean
  user: { name: string; role: 'admin' | 'user' } | null
}

export class AuthStore {
  private state: AuthState = this.loadState()

  private loadState(): AuthState {
    const saved = localStorage.getItem('auth_state')
    if (saved) {
      return JSON.parse(saved)
    }
    return { isAuthenticated: false, user: null }
  }

  private saveState() {
    localStorage.setItem('auth_state', JSON.stringify(this.state))
  }

  login(name: string, role: 'admin' | 'user' = 'admin') {
    this.state = {
      isAuthenticated: true,
      user: { name, role },
    }
    this.saveState()
  }

  logout() {
    this.state = {
      isAuthenticated: false,
      user: null,
    }
    this.saveState()
  }

  get isAuthenticated() {
    return this.state.isAuthenticated
  }

  get user() {
    return this.state.user
  }

  get isAdmin() {
    return this.state.user?.role === 'admin'
  }
}

export const auth = new AuthStore()
