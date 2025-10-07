import React, { useState } from 'react';

const ImageCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const images = [
    {
      src: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Warehouse Operations',
      title: 'Warehouse Management',
      description: 'State-of-the-art warehouse facilities'
    },
    {
      src: 'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Delivery Truck',
      title: 'Fast Delivery',
      description: 'Express delivery nationwide'
    },
    {
      src: 'https://images.pexels.com/photos/4481942/pexels-photo-4481942.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Package Tracking',
      title: 'Real-time Tracking',
      description: 'Track your packages 24/7'
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="container mb-5">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div id="tshirtCarousel" className="carousel slide shadow" data-ride="carousel">
            <div className="carousel-inner rounded">
              {images.map((image, index) => (
                <div 
                  key={index}
                  className={`carousel-item ${index === currentIndex ? 'active' : ''}`}
                >
                  <img 
                    className="d-block w-100" 
                    src={image.src} 
                    alt={image.alt}
                    style={{ height: '400px', objectFit: 'cover' }}
                  />
                  <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-75 rounded p-3">
                    <h5>{image.title}</h5>
                    <p>{image.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <button 
              className="carousel-control-prev" 
              type="button"
              onClick={prevSlide}
            >
              <span className="carousel-control-prev-icon"></span>
              <span className="sr-only">Previous</span>
            </button>
            <button 
              className="carousel-control-next" 
              type="button"
              onClick={nextSlide}
            >
              <span className="carousel-control-next-icon"></span>
              <span className="sr-only">Next</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCarousel;