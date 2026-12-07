
import { NavLink, useNavigate } from "react-router-dom"

const Navbar = () => {
    const navigate = useNavigate()
    const token = localStorage.getItem("token")

    const handleLogout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("roles")
        navigate("/login")
    }

    return (
        <nav className="ems-navbar">
            <div className="ems-navbar-container">

                <NavLink to="/" className="ems-logo">
                    EMS<span>.</span>
                </NavLink>

                {token && (
                    <button
                        className="ems-logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                )}

            </div>
            
        </nav>
    )
}

export default Navbar