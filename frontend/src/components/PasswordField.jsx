import { useState } from 'react'

function EyeSlashIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M17.94 17.94A10.94 10.94 0 0 1 12 19.5c-5.2 0-9.27-3.6-10.5-7.5a11.35 11.35 0 0 1 4.18-5.58"
        stroke="#111111"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.9 4.74A10.7 10.7 0 0 1 12 4.5c5.2 0 9.27 3.6 10.5 7.5a11.4 11.4 0 0 1-2.16 3.7"
        stroke="#111111"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.12 14.12a3 3 0 1 1-4.24-4.24"
        stroke="#111111"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 3l18 18"
        stroke="#111111"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function EyeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1.5 12C2.73 8.1 6.8 4.5 12 4.5s9.27 3.6 10.5 7.5c-1.23 3.9-5.3 7.5-10.5 7.5S2.73 15.9 1.5 12Z"
        stroke="#111111"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="12"
        r="3"
        stroke="#111111"
        strokeWidth="2"
      />
    </svg>
  )
}

function PasswordField({
  id = 'password',
  label = 'Password',
  name = 'password',
  value,
  onChange,
  autoComplete = 'current-password',
  required = false,
}) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="alaga-field-group">
      <label className="alaga-field-label" htmlFor={id}>
        {label}
      </label>
      <div className="alaga-password-wrapper">
        <input
          id={id}
          name={name}
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          required={required}
          className="alaga-input alaga-input-password"
        />
        <button
          type="button"
          className="alaga-eye-toggle"
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          title={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? <EyeIcon /> : <EyeSlashIcon />}
        </button>
      </div>
    </div>
  )
}

export default PasswordField
