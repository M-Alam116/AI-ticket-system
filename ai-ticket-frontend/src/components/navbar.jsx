import { Link, useNavigate } from "react-router-dom"

export default function Navbar() {
  const token = localStorage.getItem("token")
  let user = localStorage.getItem("user")
  if (user) {
    user = JSON.parse(user)
  }
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    navigate("/login")
  }

  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              className="text-2xl font-bold text-gray-900 hover:text-blue-600 transition-colors duration-200"
            >
              Ticket AI
            </Link>
          </div>

          {/* Navigation Items */}
          <div className="flex items-center gap-4">
            {!token ? (
              <div className="flex items-center gap-3">
                <Link
                  to="/signup"
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200"
                >
                  Sign Up
                </Link>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors duration-200 shadow-sm"
                >
                  Log In
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                {/* User Greeting */}
                <div className="hidden sm:flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-600">{user?.email?.charAt(0).toUpperCase()}</span>
                  </div>
                  <span className="text-sm text-gray-700">
                    Hi, <span className="font-medium">{user?.email}</span>
                  </span>
                </div>

                {/* Mobile User Indicator */}
                <div className="sm:hidden w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-blue-600">{user?.email?.charAt(0).toUpperCase()}</span>
                </div>

                {/* Admin Link */}
                {user && user?.role === "admin" && (
                  <Link
                    to="/admin"
                    className="px-3 py-2 text-sm font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-md transition-colors duration-200 border border-purple-200"
                  >
                    Admin
                  </Link>
                )}

                {/* Logout Button */}
                <button
                  onClick={logout}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors duration-200 border border-gray-300"
                >
                  Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
