import React, { useState } from 'react';

interface ShippingData {
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  senderAddress: string;
  receiverName: string;
  receiverEmail: string;
  receiverPhone: string;
  receiverAddress: string;
  packageType: string;
  weight: string;
  dimensions: string;
  serviceType: string;
  specialInstructions: string;
}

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
  shippingData: ShippingData;
  timestamp: string;
}

interface ShippingFormProps {
  onSubmit: (order: ShippingOrder) => void;
}

const ShippingForm: React.FC<ShippingFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<ShippingData>({
    senderName: '',
    senderEmail: '',
    senderPhone: '',
    senderAddress: '',
    receiverName: '',
    receiverEmail: '',
    receiverPhone: '',
    receiverAddress: '',
    packageType: 'document',
    weight: '',
    dimensions: '',
    serviceType: 'standard',
    specialInstructions: ''
  });
  const [showModal, setShowModal] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<ShippingOrder | null>(null);

  const contractors = [
    { name: 'John Smith', phone: '+1-555-0123', email: 'john@fastship.com', company: 'FastShip Express' },
    { name: 'Maria Garcia', phone: '+1-555-0456', email: 'maria@quickdrop.com', company: 'QuickDrop Logistics' },
    { name: 'David Chen', phone: '+1-555-0789', email: 'david@speedydelivery.com', company: 'Speedy Delivery Co.' }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generateTrackingNumber = (): string => {
    const prefix = 'DS';
    const timestamp = Date.now().toString().slice(-8);
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}${timestamp}${random}`;
  };

  const validateForm = (): boolean => {
    const requiredFields = [
      'senderName', 'senderEmail', 'senderPhone', 'senderAddress',
      'receiverName', 'receiverEmail', 'receiverPhone', 'receiverAddress',
      'weight', 'dimensions'
    ];
    
    return requiredFields.every(field => formData[field as keyof ShippingData].trim() !== '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      const randomContractor = contractors[Math.floor(Math.random() * contractors.length)];
      const trackingNumber = generateTrackingNumber();
      
      const estimatedDays = formData.serviceType === 'express' ? 1 : formData.serviceType === 'priority' ? 3 : 5;
      const estimatedDelivery = new Date(Date.now() + estimatedDays * 24 * 60 * 60 * 1000).toLocaleDateString();
      
      const shippingOrder: ShippingOrder = {
        id: Date.now().toString(),
        trackingNumber,
        status: 'Order Placed',
        contractor: randomContractor,
        estimatedDelivery,
        shippingData: formData,
        timestamp: new Date().toLocaleString()
      };
      
      setCurrentOrder(shippingOrder);
      onSubmit(shippingOrder);
      setShowModal(true);
      
      // Reset form
      setFormData({
        senderName: '',
        senderEmail: '',
        senderPhone: '',
        senderAddress: '',
        receiverName: '',
        receiverEmail: '',
        receiverPhone: '',
        receiverAddress: '',
        packageType: 'document',
        weight: '',
        dimensions: '',
        serviceType: 'standard',
        specialInstructions: ''
      });
    } else {
      alert('Please fill in all required fields before submitting.');
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setCurrentOrder(null);
  };

  return (
    <>
      <div className="container mb-5">
        <div className="row justify-content-center">
          <div className="col-12">
            <div className="card shadow">
              <div className="card-header bg-primary text-white">
                <h4 className="mb-0">Create Shipping Order</h4>
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    {/* Sender Information */}
                    <div className="col-md-6">
                      <h5 className="text-primary mb-3">Sender Information</h5>
                      
                      <div className="form-group">
                        <label htmlFor="senderName">Full Name *</label>
                        <input
                          type="text"
                          className="form-control"
                          id="senderName"
                          name="senderName"
                          value={formData.senderName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="senderEmail">Email Address *</label>
                        <input
                          type="email"
                          className="form-control"
                          id="senderEmail"
                          name="senderEmail"
                          value={formData.senderEmail}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="senderPhone">Phone Number *</label>
                        <input
                          type="tel"
                          className="form-control"
                          id="senderPhone"
                          name="senderPhone"
                          value={formData.senderPhone}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="senderAddress">Complete Address *</label>
                        <textarea
                          className="form-control"
                          id="senderAddress"
                          name="senderAddress"
                          rows={3}
                          value={formData.senderAddress}
                          onChange={handleInputChange}
                          required
                        ></textarea>
                      </div>
                    </div>

                    {/* Receiver Information */}
                    <div className="col-md-6">
                      <h5 className="text-success mb-3">Receiver Information</h5>
                      
                      <div className="form-group">
                        <label htmlFor="receiverName">Full Name *</label>
                        <input
                          type="text"
                          className="form-control"
                          id="receiverName"
                          name="receiverName"
                          value={formData.receiverName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="receiverEmail">Email Address *</label>
                        <input
                          type="email"
                          className="form-control"
                          id="receiverEmail"
                          name="receiverEmail"
                          value={formData.receiverEmail}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="receiverPhone">Phone Number *</label>
                        <input
                          type="tel"
                          className="form-control"
                          id="receiverPhone"
                          name="receiverPhone"
                          value={formData.receiverPhone}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="receiverAddress">Complete Address *</label>
                        <textarea
                          className="form-control"
                          id="receiverAddress"
                          name="receiverAddress"
                          rows={3}
                          value={formData.receiverAddress}
                          onChange={handleInputChange}
                          required
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  {/* Package Information */}
                  <div className="row">
                    <div className="col-12">
                      <h5 className="text-warning mb-3">Package Information</h5>
                    </div>
                    
                    <div className="col-md-4">
                      <div className="form-group">
                        <label htmlFor="packageType">Package Type</label>
                        <select
                          className="form-control"
                          id="packageType"
                          name="packageType"
                          value={formData.packageType}
                          onChange={handleInputChange}
                        >
                          <option value="document">Document</option>
                          <option value="package">Package</option>
                          <option value="fragile">Fragile Item</option>
                          <option value="electronics">Electronics</option>
                          <option value="clothing">Clothing</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="col-md-4">
                      <div className="form-group">
                        <label htmlFor="weight">Weight (kg) *</label>
                        <input
                          type="number"
                          step="0.1"
                          className="form-control"
                          id="weight"
                          name="weight"
                          value={formData.weight}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="col-md-4">
                      <div className="form-group">
                        <label htmlFor="dimensions">Dimensions (L×W×H cm) *</label>
                        <input
                          type="text"
                          className="form-control"
                          id="dimensions"
                          name="dimensions"
                          placeholder="e.g., 30×20×10"
                          value={formData.dimensions}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Service Options */}
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="serviceType">Service Type</label>
                        <select
                          className="form-control"
                          id="serviceType"
                          name="serviceType"
                          value={formData.serviceType}
                          onChange={handleInputChange}
                        >
                          <option value="standard">Standard (5-7 days)</option>
                          <option value="priority">Priority (2-3 days)</option>
                          <option value="express">Express (Next day)</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="form-group">
                        <label htmlFor="specialInstructions">Special Instructions</label>
                        <textarea
                          className="form-control"
                          id="specialInstructions"
                          name="specialInstructions"
                          rows={2}
                          placeholder="Handle with care, fragile, etc."
                          value={formData.specialInstructions}
                          onChange={handleInputChange}
                        ></textarea>
                      </div>
                    </div>
                  </div>
                  
                  <button type="submit" className="btn btn-primary btn-lg btn-block">
                    Create Shipping Order
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showModal && currentOrder && (
        <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-success text-white">
                <h5 className="modal-title">Shipping Order Created Successfully!</h5>
                <button type="button" className="close text-white" onClick={closeModal}>
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body">
                <div className="text-center mb-4">
                  <i className="fas fa-shipping-fast text-success" style={{ fontSize: '3rem' }}></i>
                  <h6 className="mt-2">Your package is ready for pickup!</h6>
                </div>
                
                <div className="row">
                  <div className="col-md-6">
                    <div className="card bg-light">
                      <div className="card-body">
                        <h6 className="card-title text-primary">Order Details</h6>
                        <p><strong>Tracking Number:</strong> {currentOrder.trackingNumber}</p>
                        <p><strong>Status:</strong> <span className="badge badge-info">{currentOrder.status}</span></p>
                        <p><strong>Estimated Delivery:</strong> {currentOrder.estimatedDelivery}</p>
                        <p><strong>Service Type:</strong> {currentOrder.shippingData.serviceType}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-md-6">
                    <div className="card bg-light">
                      <div className="card-body">
                        <h6 className="card-title text-success">Assigned Contractor</h6>
                        <p><strong>Name:</strong> {currentOrder.contractor.name}</p>
                        <p><strong>Company:</strong> {currentOrder.contractor.company}</p>
                        <p><strong>Phone:</strong> {currentOrder.contractor.phone}</p>
                        <p><strong>Email:</strong> {currentOrder.contractor.email}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="alert alert-info mt-3">
                  <i className="fas fa-info-circle mr-2"></i>
                  <strong>Next Steps:</strong> Your assigned contractor will contact you within 2 hours to arrange pickup. 
                  You can track your package using the tracking number provided above.
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                  Close
                </button>
                <button type="button" className="btn btn-primary" onClick={() => {
                  navigator.clipboard.writeText(currentOrder.trackingNumber);
                  alert('Tracking number copied to clipboard!');
                }}>
                  Copy Tracking Number
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ShippingForm;