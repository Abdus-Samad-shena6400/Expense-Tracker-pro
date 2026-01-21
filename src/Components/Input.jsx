import React from 'react'

const Input = ({label,name,id,value,onChange,error}) => {
  return (
    <div className="input-container">
        <label htmlFor={id}>{label}</label>
        <input
          type="text"
          name={name}
          id={id}
          value={value}
          onChange={onChange}
        />
        {error && <p style={{color: 'red', fontSize: '14px', margin: '4px 0 0 0'}}>{error}</p>}
      </div>
  )
}

export default Input