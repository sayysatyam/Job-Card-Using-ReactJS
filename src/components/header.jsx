import React from 'react'
import { Search } from 'lucide-react'
import { Bell  } from 'lucide-react'
const Header = () => {
  return (
    <div className="header">
                <div className="search">
                    <p><Search size={14} strokeWidth={1.75} /></p>
                    <input type="text" placeholder='Search' ></input>
                </div>
                <div className="h-2">
                  <p id="p1">Post Job</p>
                  <p id="#noti"><Bell size={30} strokeWidth={1.75} style={{stroke:"white"}} /></p>
                  <img src="https://images.unsplash.com/photo-1511367461989-f85a21fda167?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2231"></img>
                </div>
            </div>
  )
}

export default Header
