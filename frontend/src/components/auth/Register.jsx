
import axios from 'axios'
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import Loader from '../common/Loader'

const Register = () => {

    const [user, setUser] = useState({
        username: '',
        email: '',
        password: ''
    })

    const [errorM, setErrorM] = useState('')
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target

        setUser({
            ...user,
            [name]: value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        setLoading(true)
        setErrorM('')

        try {
            await axios.post(
                'http://localhost:8080/auth/register',
                user
            )

            navigate("/verify-otp", {
                state: {
                    email: user.email
                }
            })

        } catch (err) {
            setErrorM(err.response?.data || "Something went wrong!")
            console.log(err)

        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-page">

            <div className="auth-card">

                <div className="auth-header">

                    <span className="auth-brand">EMS</span>

                    <h3 className="auth-title">
                        Create Account
                    </h3>

                    <p className="auth-subtitle">
                        Register to get started with your EMS workspace
                    </p>

                </div>

                {loading && <Loader />}

                <form onSubmit={handleSubmit}>

                    <div className="form-floating mb-3">
                        <input
                            type="text"
                            className="form-control"
                            name="username"
                            id="fname"
                            placeholder="Username"
                            value={user.username}
                            onChange={handleChange}
                            required
                        />

                        <label htmlFor="fname">
                            Username
                        </label>
                    </div>

                    <div className="form-floating mb-3">
                        <input
                            type="email"
                            className="form-control"
                            name="email"
                            id="femail"
                            placeholder="Email"
                            value={user.email}
                            onChange={handleChange}
                            required
                        />

                        <label htmlFor="femail">
                            Email Address
                        </label>
                    </div>

                    <div className="form-floating mb-3">
                        <input
                            type="password"
                            className="form-control"
                            name="password"
                            id="fpass"
                            placeholder="Password"
                            value={user.password}
                            onChange={handleChange}
                            required
                        />

                        <label htmlFor="fpass">
                            Password
                        </label>
                    </div>

                    {errorM && (
                        <div
                            className="alert alert-danger"
                            role="alert"
                        >
                            {errorM}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn btn-primary auth-submit"
                        disabled={loading}
                    >
                        {loading ? 'Creating Account...' : 'Create Account'}
                    </button>

                </form>

                <div className="auth-footer">
                    Already have an account?
                    {' '}
                    <NavLink to="/login">
                        Sign In
                    </NavLink>
                </div>

            </div>

        </div>
    )
}

export default Register
