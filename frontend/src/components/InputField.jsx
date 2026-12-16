function InputField({
  id,
  label,
  type = 'text',
  name,
  value,
  onChange,
  autoComplete,
  required = false,
}) {
  return (
    <div className="alaga-field-group">
      <label className="alaga-field-label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        required={required}
        className="alaga-input"
      />
    </div>
  )
}

export default InputField
