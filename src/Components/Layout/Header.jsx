import React from 'react'

function Header() {
  return (
    <div>
        <div className='navbar'>
        <div className='nav-left'>
            <span className='menu'><a href="/"><img src="Assets/Menu.png" alt="" /></a></span>
            <span className='logo'><a href="/"><img src="Assets/Sanofi.png" alt="" /></a></span>
        </div>
        <div className='nav-right'>
            <span className='nav-btn'><button className='msl'>Find an MSL near you</button></span>
            <span className='nav-profile'><a href="/"><img src="Assets/Profile.png" alt="" /></a></span>
        </div>
        </div>
    </div>
  )
}

export default Header