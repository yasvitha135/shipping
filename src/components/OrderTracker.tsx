import React, { useState } from 'react';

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

interface OrderTrackerProps {
  orders: ShippingOrder[];
}

const OrderTracker: React.FC<OrderTrackerProps> = ({ orders }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<ShippingOrder | null>(null);

  const statusColors: { [key: string]: string } = {
    'Order Placed': 'info',
    'Picked Up': 'warning',
    'In Transit': 'primary',
    'Out for Delivery': 'success',
    'Delivered': 'success'
  };

  const statusIcons: { [key: string]: string } = {
    'Order Placed': 'fas fa-clipboard-list',
    'Picked Up': 'fas fa-truck-pickup',
    'In Transit': 'fas fa-shipping-fast',
    'Out for Delivery': 'fas fa-truck',
    'Delivered': 'fas fa-check-circle'
  };

  const filteredOrders = orders.filter(order =>
    order.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.shippingData.senderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.shippingData.receiverName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const updateOrderStatus = (orderId: string) => {
    const statuses = ['Order Placed', 'Picked Up', 'In Transit', 'Out for Delivery', 'Delivered'];
    const order = orders.find(o => o.id === orderId);
    if (order) {
      const currentIndex = statuses.indexOf(order.status);
      if (currentIndex < statuses.length - 1) {
        order.status = statuses[currentIndex + 1];
        setSelectedOrder({ ...order });
      }
    }
  };

  if (orders.length === 0) {
    return (
      <div className="container mb-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 text-center">
            <div className="card shadow">
              <div className="card-body py-5">
                <i className="fas fa-search text-muted" style={{ fontSize: '3rem' }}></i>
                <h5 className="mt-3 text-muted">No Orders to Track</h5>
                <p className="text-muted">Create your first shipping order to start tracking packages.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="container mb-5">
        <div className="row">
          <div className="col-12">
            <div className="card shadow">
              <div className="card-header bg-info text-white">
                <h4 className="mb-0">Package Tracking</h4>
              </div>
              <div className="card-body">
                <div className="row mb-4">
                  <div className="col-12 col-md-6">
                    <div className="form-group">
                      <label htmlFor="trackingSearch">Search by Tracking Number or Name</label>
                      <input
                        type="text"
                        className="form-control"
                        id="trackingSearch"
                        placeholder="Enter tracking number or name..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-12 col-md-6 d-flex align-items-end">
                    <div className="alert alert-info mb-0 w-100">
                      <small><i className="fas fa-info-circle mr-1"></i>
                      Found {filteredOrders.length} order(s)</small>
                    </div>
                  </div>
                </div>

                <div className="row">
                  {filteredOrders.map((order) => (
                    <div key={order.id} className="col-12 col-lg-6 mb-4">
                      <div className="card border-left-primary shadow-sm">
                        <div className="card-body">
                          <div className="d-flex justify-content-between align-items-start mb-3">
                            <div>
                              <h6 className="card-title mb-1">{order.trackingNumber}</h6>
                              <small className="text-muted">{order.timestamp}</small>
                            </div>
                            <span className={`badge badge-${statusColors[order.status]} badge-pill`}>
                              <i className={`${statusIcons[order.status]} mr-1`}></i>
                              {order.status}
                            </span>
                          </div>

                          <div className="row mb-3">
                            <div className="col-6">
                              <small className="text-muted">From:</small>
                              <p className="mb-1 font-weight-bold">{order.shippingData.senderName}</p>
                              <small className="text-muted">{order.shippingData.senderAddress.substring(0, 30)}...</small>
                            </div>
                            <div className="col-6">
                              <small className="text-muted">To:</small>
                              <p className="mb-1 font-weight-bold">{order.shippingData.receiverName}</p>
                              <small className="text-muted">{order.shippingData.receiverAddress.substring(0, 30)}...</small>
                            </div>
                          </div>

                          <div className="border-top pt-3">
                            <div className="row">
                              <div className="col-6">
                                <small className="text-muted">Contractor:</small>
                                <p className="mb-0 font-weight-bold">{order.contractor.name}</p>
                                <small className="text-muted">{order.contractor.company}</small>
                              </div>
                              <div className="col-6">
                                <small className="text-muted">Est. Delivery:</small>
                                <p className="mb-0 font-weight-bold">{order.estimatedDelivery}</p>
                              </div>
                            </div>
                          </div>

                          <div className="mt-3">
                            <button 
                              className="btn btn-outline-primary btn-sm mr-2"
                              onClick={() => setSelectedOrder(order)}
                            >
                              View Details
                            </button>
                            <button 
                              className="btn btn-outline-success btn-sm mr-2"
                              onClick={() => updateOrderStatus(order.id)}
                              disabled={order.status === 'Delivered'}
                            >
                              Update Status
                            </button>
                            <button 
                              className="btn btn-outline-info btn-sm"
                              onClick={() => {
                                window.open(`tel:${order.contractor.phone}`);
                              }}
                            >
                              Call Contractor
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="modal fade show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-xl modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">Order Details - {selectedOrder.trackingNumber}</h5>
                <button type="button" className="close text-white" onClick={() => setSelectedOrder(null)}>
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body">
                <div className="row">
                  {/* Sender & Receiver Info */}
                  <div className="col-md-6">
                    <div className="card mb-3">
                      <div className="card-header bg-light">
                        <h6 className="mb-0">Sender Information</h6>
                      </div>
                      <div className="card-body">
                        <p><strong>Name:</strong> {selectedOrder.shippingData.senderName}</p>
                        <p><strong>Email:</strong> {selectedOrder.shippingData.senderEmail}</p>
                        <p><strong>Phone:</strong> {selectedOrder.shippingData.senderPhone}</p>
                        <p><strong>Address:</strong> {selectedOrder.shippingData.senderAddress}</p>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="card mb-3">
                      <div className="card-header bg-light">
                        <h6 className="mb-0">Receiver Information</h6>
                      </div>
                      <div className="card-body">
                        <p><strong>Name:</strong> {selectedOrder.shippingData.receiverName}</p>
                        <p><strong>Email:</strong> {selectedOrder.shippingData.receiverEmail}</p>
                        <p><strong>Phone:</strong> {selectedOrder.shippingData.receiverPhone}</p>
                        <p><strong>Address:</strong> {selectedOrder.shippingData.receiverAddress}</p>
                      </div>
                    </div>
                  </div>

                  {/* Package & Contractor Info */}
                  <div className="col-md-6">
                    <div className="card mb-3">
                      <div className="card-header bg-light">
                        <h6 className="mb-0">Package Information</h6>
                      </div>
                      <div className="card-body">
                        <p><strong>Type:</strong> {selectedOrder.shippingData.packageType}</p>
                        <p><strong>Weight:</strong> {selectedOrder.shippingData.weight} kg</p>
                        <p><strong>Dimensions:</strong> {selectedOrder.shippingData.dimensions} cm</p>
                        <p><strong>Service:</strong> {selectedOrder.shippingData.serviceType}</p>
                        {selectedOrder.shippingData.specialInstructions && (
                          <p><strong>Instructions:</strong> {selectedOrder.shippingData.specialInstructions}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="card mb-3">
                      <div className="card-header bg-light">
                        <h6 className="mb-0">Contractor Details</h6>
                      </div>
                      <div className="card-body">
                        <p><strong>Name:</strong> {selectedOrder.contractor.name}</p>
                        <p><strong>Company:</strong> {selectedOrder.contractor.company}</p>
                        <p><strong>Phone:</strong> 
                          <a href={`tel:${selectedOrder.contractor.phone}`} className="ml-2 btn btn-sm btn-outline-primary">
                            {selectedOrder.contractor.phone}
                          </a>
                        </p>
                        <p><strong>Email:</strong> 
                          <a href={`mailto:${selectedOrder.contractor.email}`} className="ml-2 btn btn-sm btn-outline-primary">
                            {selectedOrder.contractor.email}
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status Timeline */}
                <div className="card">
                  <div className="card-header bg-light">
                    <h6 className="mb-0">Delivery Status</h6>
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-12">
                        <p><strong>Current Status:</strong> 
                          <span className={`badge badge-${statusColors[selectedOrder.status]} ml-2`}>
                            <i className={`${statusIcons[selectedOrder.status]} mr-1`}></i>
                            {selectedOrder.status}
                          </span>
                        </p>
                        <p><strong>Estimated Delivery:</strong> {selectedOrder.estimatedDelivery}</p>
                        <p><strong>Order Created:</strong> {selectedOrder.timestamp}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setSelectedOrder(null)}>
                  Close
                </button>
                <button type="button" className="btn btn-primary" onClick={() => {
                  navigator.clipboard.writeText(selectedOrder.trackingNumber);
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

export default OrderTracker;