import React from 'react'

const Select = ({ label, id, name, value, error, options, defultOption, onChange }) => {
  return (
     <div className="input-container">
        <label htmlFor={id}>{label}</label>
        <select
          id={id}
          name={name}
          /* ref={category} */ value={value}
          onChange={onChange}
          
        >
          {!value && defultOption && (<option value="" hidden>{defultOption}</option>)}
          
          
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}   

        
        </select>
        {error && <p style={{color: 'red', fontSize: '14px', margin: '4px 0 0 0'}}>{error}</p>}
      </div>
  )
}

export default Select