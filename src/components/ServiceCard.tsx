import React, { useState } from 'react';

interface ServiceCardProps {
  src: string;
  title: string;
  description: string;
  price: string;
  features: string[];
}

const ServiceCard: React.FC<ServiceCardProps> = ({ src, title, description, price, features }) => {
  const [inquiryCount, setInquiryCount] = useState(0);

  const handleGetQuote = () => {
    setInquiryCount(prevCount => prevCount + 1);
    alert(`Quote requested for ${title}. Our team will contact you within 2 hours.`);
  };

  return (
    <div className="col-12 col-md-6 col-lg-4 mb-4">
      <div className="card h-100 shadow-sm hover-shadow">
        <img 
          src={src} 
          className="card-img-top" 
          alt={title}
          style={{ height: '250px', objectFit: 'cover' }}
        />
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{description}</p>
          <div className="features-list mb-3">
            <h6 className="text-muted">Features:</h6>
            <ul className="list-unstyled">
              {features.map((feature, index) => (
                <li key={index} className="mb-1">
                  <i className="fas fa-check text-success mr-2"></i>
                  <small>{feature}</small>
                </li>
              ))}
            </ul>
          </div>
          <div className="price-section mb-3 mt-auto">
            <span className="h4 text-primary font-weight-bold">{price}</span>
          </div>
          <div className="mt-auto">
            <button 
              className="btn btn-primary btn-block mb-2"
              onClick={handleGetQuote}
            >
              Get Quote
            </button>
            <small className="text-muted">{inquiryCount} inquiries made</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;