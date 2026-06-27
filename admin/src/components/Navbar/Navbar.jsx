import React from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';

const Navbar = ({ setToken }) => {

  const logoutHandler = () => {
    localStorage.removeItem("adminToken");
    setToken(""); // Remove token state
  };

  return (
    <div className='navbar'>
      <img className='logo' src={assets.logo} alt='' />
      
      <div className='navbar-right'>
        <img className='profile' src={assets.profile_image} alt="" />

        <button className="logout-btn" onClick={logoutHandler}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
