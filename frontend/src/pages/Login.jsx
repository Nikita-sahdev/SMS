import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import illustrationImg from '../assets/alaga-login-illustration.png'
import InputField from '../components/InputField'
import PasswordField from '../components/PasswordField'
import {
  getDashboardRouteByRole,
  getSocialLoginUrl,
  loginWithCredentials,
} from '../services/authService'
import '../styles/login.css'

const LOGO_LETTERS = [
  { char: 'A', variant: 'primary', className: 'alaga-letter-1' },
  { char: 'l', variant: 'primary', className: 'alaga-letter-2' },
  { char: 'a', variant: 'primary', className: 'alaga-letter-3' },
  { char: 'g', variant: 'primary', className: 'alaga-letter-4' },
  { char: 'a', variant: 'primary', className: 'alaga-letter-5' },
  { char: 'L', variant: 'secondary', className: 'alaga-letter-6' },
  { char: 'M', variant: 'secondary', className: 'alaga-letter-7' },
  { char: 'S', variant: 'secondary', className: 'alaga-letter-8' },
]

function GoogleIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
      />
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.72 2.89c2.17-2 3.7-4.95 3.7-8.71Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62Z"
      />
      <path
        fill="#34A853"
        d="M12 23c3.24 0 5.95-1.08 7.93-2.91l-3.72-2.89c-1.08.73-2.45 1.16-4.21 1.16-3.27 0-6.04-2.21-7.03-5.19H1.18v2.99C3.01 19.72 7.17 23 12 23Z"
      />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#FFFFFF"
        d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.03.28-1.73 1.76-1.73Z"
      />
    </svg>
  )
}

function MicrophoneIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="9"
        y="3"
        width="6"
        height="11"
        rx="3"
        stroke="#111111"
        strokeWidth="1.9"
      />
      <path
        d="M6 10.5v.5a6 6 0 0 0 12 0v-.5"
        stroke="#111111"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M12 17v4M8.5 21h7"
        stroke="#111111"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  )
}

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState(null)

  const handleSubmit = async (event) => {
    event.preventDefault()

    const username = email.trim()
    if (!username || !password) {
      setStatus({ type: 'error', text: 'Please enter both username/email and password.' })
      return
    }

    if (isSubmitting) {
      return
    }

    setIsSubmitting(true)
    setStatus(null)

    try {
      const data = await loginWithCredentials({ username, password })
      navigate(getDashboardRouteByRole(data?.role), { replace: true })
    } catch (error) {
      const httpStatus = error?.response?.status
      const errorMessage =
        error?.response?.data?.error ||
        error?.response?.data?.detail ||
        (httpStatus === 502 || httpStatus === 504
          ? 'Backend server is not reachable (HTTP 502 Bad Gateway). Start Django on port 8000 or set VITE_BACKEND_URL.'
          : httpStatus
            ? `Login failed (HTTP ${httpStatus}).`
            : 'Unable to reach the login server. Make sure the backend is running.')
      setStatus({
        type: 'error',
        text: errorMessage,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleProviderLogin = (provider) => {
    if (provider === 'audio') {
      setStatus({
        type: 'info',
        text: 'Audio Login selected. Voice authentication is ready to connect.',
      })
      return
    }

    const label = provider === 'google' ? 'Google' : 'Facebook'
    setStatus({
      type: 'info',
      text: `${label} login ready (${getSocialLoginUrl(provider)}).`,
    })
  }

  const handleRegisterClick = () => {
    setStatus({
      type: 'info',
      text: 'Registration page is not configured yet.',
    })
  }

  return (
    <main className="alaga-login-page">
      <section className="alaga-login-container" aria-label="AlagaLMS Login">
        <div className="alaga-illustration-col">
          <img
            src={illustrationImg}
            alt="Two cheerful students riding a giant yellow pencil"
            className="alaga-illustration-img"
          />
        </div>

        <div className="alaga-form-col">
          <h1 className="alaga-logo" aria-label="AlagaLMS">
            {LOGO_LETTERS.map((item) => (
              <span
                key={item.className}
                className={`alaga-logo-letter alaga-logo-${item.variant} ${item.className}`}
              >
                {item.char}
              </span>
            ))}
          </h1>

          <form className="alaga-login-form" onSubmit={handleSubmit} noValidate>
            <InputField
              id="email"
              name="username"
              type="text"
              label="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />

            <PasswordField
              id="password"
              name="password"
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            <button
              type="submit"
              className="alaga-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>

            <div className="alaga-login-with-section">
              <p className="alaga-login-with-label">Login with:</p>
              <div className="alaga-provider-row">
                <button
                  type="button"
                  className="alaga-provider-btn"
                  onClick={() => handleProviderLogin('google')}
                >
                  <span className="alaga-provider-icon-box alaga-provider-google">
                    <GoogleIcon />
                  </span>
                  <span className="alaga-provider-text">Google</span>
                </button>

                <button
                  type="button"
                  className="alaga-provider-btn"
                  onClick={() => handleProviderLogin('facebook')}
                >
                  <span className="alaga-provider-icon-box alaga-provider-facebook">
                    <FacebookIcon />
                  </span>
                  <span className="alaga-provider-text">Facebook</span>
                </button>

                <button
                  type="button"
                  className="alaga-provider-btn"
                  onClick={() => handleProviderLogin('audio')}
                >
                  <span className="alaga-provider-icon-box alaga-provider-audio">
                    <MicrophoneIcon />
                  </span>
                  <span className="alaga-provider-text">Audio Login</span>
                </button>
              </div>
            </div>

            {status && (
              <output
                className={`alaga-status-message${status.type === 'error' ? ' alaga-status-error' : ''
                  }`}
              >
                {status.text}
              </output>
            )}

            <p className="alaga-register-prompt">
              Not yet a Member?{' '}
              <button
                type="button"
                className="alaga-register-link"
                onClick={handleRegisterClick}
              >
                Register Now
              </button>
            </p>
          </form>
        </div>
      </section>
    </main>
  )
}

export default Login
