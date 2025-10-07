import React from 'react';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="bg-dark text-white py-4 mb-4">
      <div className="container">
        <div className="row">
          <div className="col-12 text-center">
            <h1 className="display-4 font-weight-bold">{title}</h1>
            <p className="lead">Professional Drop Shipping & Logistics Services</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;