function Navbar({ user, onLogout }) {
  const getRoleIcon = (role) => {
    switch (role) {
      case 'seller':
        return '🏪'
      case 'buyer':
        return '🛍️'
      case 'delivery':
        return '🚚'
      default:
        return '👤'
    }
  }

  const getRoleLabel = (role) => {
    return role.charAt(0).toUpperCase() + role.slice(1)
  }

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span className="navbar-logo-icon">🛒</span>
        <h2>AI E-Commerce</h2>
      </div>
      <div className="navbar-user">
        <span className="user-badge">
          {getRoleIcon(user.role)} {getRoleLabel(user.role)}: {user.username}
        </span>
        <button className="btn btn-secondary" onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar
