import React from 'react'

interface NavBarProps {
    listItems: string[];
    className?: string;
    classNameItems?: string;
}

const NavBar = ({ listItems, className, classNameItems }: NavBarProps) => {
  return (
    <div>
      <ul className={className}>
        {listItems.map((item, index) => (
          <li className={classNameItems} key={index}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default NavBar
