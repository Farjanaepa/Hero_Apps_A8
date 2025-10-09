import React from 'react';
import { Link, NavLink } from 'react-router';
import logo from '../assets/logo.png'
import git from '../assets/github.png'
const Navbar = () => {

  const activeClass =
  "text-purple-600 font-semibold border-b-2 border-purple-600 pb-1";
const inactiveClass = "text-gray-600 hover:text-purple-400 pb-1";

    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
        <NavLink to='/'
         end
         className={({ isActive }) => (isActive ? activeClass : inactiveClass)}>Home</NavLink>
      </li>
      <li>
        <NavLink to='/apps'
         className={({ isActive }) =>
          isActive ? activeClass : inactiveClass
        }>Apps</NavLink>
      </li>
      <li>
        <NavLink to='/installapps'
         className={({ isActive }) =>
          isActive ? activeClass : inactiveClass
        }>Installation</NavLink>
      </li>
      </ul>
    </div>
    <Link to='/' className="text-md flex items-center"><img src={logo} className='max-w-10' alt="" /><span className="font-semibold text-purple-600">HERO.IO</span></Link>
  </div>
  <div className="navbar-center">
    <ul className="menu menu-horizontal px-1  hidden lg:flex">
       <li>
        <NavLink to='/'
         end
         className={({ isActive }) => (isActive ? activeClass : inactiveClass)}>Home</NavLink>
      </li>
      <li>
        <NavLink to='/apps'
         className={({ isActive }) =>
          isActive ? activeClass : inactiveClass
        }>Apps</NavLink>
      </li>
      <li>
        <NavLink to='/installapps'
         className={({ isActive }) =>
          isActive ? activeClass : inactiveClass
        }>Installation</NavLink>
      </li>
     
    </ul>
  </div>
  <div className="navbar-end">
    
    <NavLink to='/installapps' className="btn bg-[linear-gradient(125.07deg,#632EE3,#9F62F2)] text-white"><img src={git} className='w-6 p-[2px] bg-white rounded-xl ' alt="" />Contribute</NavLink>
    
  </div>
        </div>
        </div>
    );
};

export default Navbar;