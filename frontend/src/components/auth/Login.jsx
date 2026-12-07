
import axios from 'axios'
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import Api from './Api'
import Loader from '../common/Loader'
import AllertMessage from '../common/AllertMessage'

const Login = () => {

    const [user, setUser] = useState({
        usernameOrEmail: '',
        password: ''
    })

    const navigate = useNavigate()
    const [errorM, setErrorM] = useState('')
    const [showVerifyOptions, setShowVerifyOptions] = useState(false)
    const [loading, setLoading] = useState(false)
    const [successMessage, setSuccessMessage] = useState('')

    const handleChange = (e) => {
        const { name, value } = e.target

        setUser({
            ...user,
            [name]: value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        setLoading(true)
        setErrorM('')
        setSuccessMessage('')
        setShowVerifyOptions(false)

        axios.post('http://localhost:8080/auth/login', user)
            .then((result) => {
                localStorage.setItem("token", result.data.jwtToken)
                localStorage.setItem("roles", JSON.stringify(result.data.roles))

                navigate('/')
            })
            .catch((err) => {
                setErrorM(err.response?.data || "Something went wrong")

                if (err.response?.data === "Please Verify Your Email First!") {
                    localStorage.setItem("unverifiedEmail", user.usernameOrEmail)
                    setShowVerifyOptions(true)
                }

                console.log(err)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    const handleResendOtp = async () => {
        setLoading(true)
        setErrorM('')
        setSuccessMessage('')

        try {
            await Api.post("/otp/resend", {
                email: localStorage.getItem("unverifiedEmail")
            })

            setSuccessMessage('OTP sent successfully!')
        } catch (err) {
            setErrorM(err.response?.data || "Failed to send OTP")
            console.log(err)
        } finally {
            setLoading(false)
        }
    }

    const handleVerifyEmail = () => {
        navigate("/verify-otp", {
            state: {
                email: localStorage.getItem('unverifiedEmail')
            }
        })
    }

    return (
        <div className="auth-page">

            <div className="auth-card">

                <div className="auth-header">
                    <span className="auth-brand">EMS</span>

                    <h3 className="auth-title">
                        Welcome Back
                    </h3>

                    <p className="auth-subtitle">
                        Sign in to your Employee Management workspace
                    </p>
                </div>

                {loading && <Loader />}

                <AllertMessage
                    type="success"
                    message={successMessage}
                />

                <form onSubmit={handleSubmit}>

                    <div className="form-floating mb-3">
                        <input
                            type="text"
                            className="form-control"
                            name="usernameOrEmail"
                            id="fname"
                            placeholder="Username or Email"
                            value={user.usernameOrEmail}
                            onChange={handleChange}
                            required
                        />

                        <label htmlFor="fname">
                            Username or Email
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

                    <AllertMessage
                        type="danger"
                        message={errorM}
                    />

                    {showVerifyOptions && (
                        <div className="auth-verify-options">

                            <p>
                                Your email isn't verified yet.
                            </p>

                            <button
                                type="button"
                                className="btn btn-outline-warning btn-sm"
                                onClick={handleResendOtp}
                                disabled={loading}
                            >
                                Resend OTP
                            </button>

                            <button
                                type="button"
                                className="btn btn-outline-primary btn-sm"
                                onClick={handleVerifyEmail}
                            >
                                Verify Email
                            </button>

                        </div>
                    )}

                    <div className="auth-form-actions">

                        <NavLink to="/forgot-password">
                            Forgot password?
                        </NavLink>

                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary auth-submit"
                        disabled={loading}
                    >
                        {loading ? 'Signing in...' : 'Sign In'}
                    </button>

                </form>

                <div className="auth-footer">
                    Don't have an account?
                    {' '}
                    <NavLink to="/register">
                        Create Account
                    </NavLink>
                </div>

            </div>

        </div>
    )
}

export default Login
