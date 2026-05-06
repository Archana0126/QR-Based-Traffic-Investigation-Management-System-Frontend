import React from "react";
import "./header.css";

function Header() {
  return (
    <>
      <header className="gov-header">
        <div className="header-left">
          <img src="../Images/image.png" alt="Gov Logo" className="gov-logo" />
          <span className="gov-title">Government of Maharashtra</span>
        </div>

        <div className="header-right">
          <span className="portal-name">
            Smart Traffic Investigation System
          </span>
        </div>
      </header>
      
    </>
  );
}

export default Header;
