import { Link } from 'react-router'

export function LandingContainer() {
  return (
    <section className="mx-auto max-w-2xl text-center space-y-4">
      <h1 className="text-3xl font-bold">TaskGuard</h1>
      <p className="text-gray-600">
        Secure, simple, and production-ready task management.
      </p>
      <Link to='/login'>Get Started</Link>
    </section>
  )
}
