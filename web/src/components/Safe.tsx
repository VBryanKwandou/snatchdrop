import { Component, type ReactNode } from 'react'

// Keeps one broken section from blanking the whole page. The rest of the page stays usable.
export class Safe extends Component<{ children: ReactNode; name: string }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.warn(`[${this.props.name}] hidden after an error:`, error)
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}
