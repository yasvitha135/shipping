import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ButtonGroup from './components/ButtonGroup';
import ImageCarousel from './components/ImageCarousel';
import ServiceCard from './components/ServiceCard';
import ShippingForm from './components/ShippingForm';
import OrderTracker from './components/OrderTracker';

interface ShippingOrder {
  id: string;
  trackingNumber: string;
  status: string;
  contractor: {
    name: string;
    phone: string;
    email: string;
    company: string;
  };
  estimatedDelivery: string;
  shippingData: any;
  timestamp: string;
}

interface SubmittedOrder {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}

declare global {
  interface Window {
    $: any;
    jQuery: any;
  }
}

function App() {
  const [shippingOrders, setShippingOrders] = useState<ShippingOrder[]>([]);

  useEffect(() => {
    // Initialize jQuery for Bootstrap components
    if (typeof window !== 'undefined') {
      const script1 = document.createElement('script');
      script1.src = 'https://code.jquery.com/jquery-3.6.0.min.js';
      script1.async = true;
      document.head.appendChild(script1);

      const script2 = document.createElement('script');
      script2.src = 'https://cdn.jsdelivr.net/npm/bootstrap@4.6.0/dist/js/bootstrap.bundle.min.js';
      script2.async = true;
      document.head.appendChild(script2);

      const link = document.createElement('link');
      link.href = 'https://cdn.jsdelivr.net/npm/bootstrap@4.6.0/dist/css/bootstrap.min.css';
      link.rel = 'stylesheet';
      document.head.appendChild(link);

      // Add Font Awesome for icons
      const fontAwesome = document.createElement('link');
      fontAwesome.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css';
      fontAwesome.rel = 'stylesheet';
      document.head.appendChild(fontAwesome);
    }
  }, []);

  const handleShippingOrderSubmit = (order: ShippingOrder) => {
    setShippingOrders(prev => [order, ...prev]);
  };

  const handlePrimaryClick = () => {
    alert('📦 Package Tracking: Enter your tracking number to monitor your shipment in real-time!');
  };

  const handleSuccessClick = () => {
    alert('🚚 Ship Now: Create a new shipping order and get instant quotes from our network!');
  };

  const handleDangerClick = () => {
    alert('💰 Get Quote: Receive competitive pricing for your shipping needs within minutes!');
  };

  const shippingServices = [
    {
      src: 'https://images.pexels.com/photos/4481942/pexels-photo-4481942.jpeg?auto=compress&cs=tinysrgb&w=400',
      title: 'Express Delivery',
      description: 'Next-day delivery service for urgent shipments across the country.',
      price: 'From $15.99',
      features: ['Next-day delivery', 'Real-time tracking', 'Insurance included', 'Signature required']
    },
    {
      src: 'https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg?auto=compress&cs=tinysrgb&w=400',
      title: 'Standard Shipping',
      description: 'Reliable and cost-effective shipping solution for regular deliveries.',
      price: 'From $8.99',
      features: ['3-5 day delivery', 'Package tracking', 'Secure handling', 'Affordable rates']
    },
    {
      src: 'https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=400',
      title: 'Bulk Shipping',
      description: 'Specialized service for large volume shipments and business needs.',
      price: 'Custom Quote',
      features: ['Volume discounts', 'Dedicated support', 'Flexible pickup', 'Custom solutions']
    }
  ];

  return (
    <div className="App">
      <style>{`
        .hover-shadow:hover {
          box-shadow: 0 8px 16px rgba(0,0,0,0.2) !important;
          transition: all 0.3s ease;
        }
        .bg-opacity-75 {
          background-color: rgba(0,0,0,0.75) !important;
        }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .carousel-item img {
          transition: transform 0.3s ease;
        }
        .carousel-item:hover img {
          transform: scale(1.05);
        }
      `}</style>

      {/* Header Component */}
      <Header title="DropShip Pro - Professional Logistics Solutions" />

      {/* Button Group Component */}
      <ButtonGroup 
        onPrimaryClick={handlePrimaryClick}
        onSuccessClick={handleSuccessClick}
        onDangerClick={handleDangerClick}
      />

      {/* Image Carousel Component */}
      <ImageCarousel />

      {/* Service Cards Row */}
      <div className="container mb-5">
        <div className="row">
          <div className="col-12 text-center mb-4">
            <h2>Our Shipping Services</h2>
            <p className="lead text-muted">Choose the perfect shipping solution for your needs</p>
          </div>
        </div>
        <div className="row">
          {shippingServices.map((service, index) => (
            <ServiceCard 
              key={index}
              src={service.src}
              title={service.title}
              description={service.description}
              price={service.price}
              features={service.features}
            />
          ))}
        </div>
      </div>

      {/* Shipping Form Component */}
      <ShippingForm onSubmit={handleShippingOrderSubmit} />

      {/* Order Tracking Component */}
      <OrderTracker orders={shippingOrders} />

      {/* Footer */}
      <footer className="bg-dark text-white py-4 mt-5">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <p>&copy; 2025 DropShip Pro. All rights reserved. | Professional Logistics & Shipping Solutions</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;