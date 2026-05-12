import React from 'react'

interface ButtonProps {
  label?: string
  onClick: () => void
  children?: React.ReactNode
}

const Button = ({label, onClick, children}: ButtonProps) => {
  return (
    <div>
      <button onClick={onClick} className='bg-blue-500 text-white p-2 rounded'>
        {children ? children : label}
      </button>
    </div>
  )
}

export default Button
