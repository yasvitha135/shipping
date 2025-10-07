import React from 'react';

interface ButtonGroupProps {
  onPrimaryClick: () => void;
  onSuccessClick: () => void;
  onDangerClick: () => void;
}

const ButtonGroup: React.FC<ButtonGroupProps> = ({ 
  onPrimaryClick, 
  onSuccessClick, 
  onDangerClick 
}) => {
  return (
    <div className="container mb-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8">
          <div className="card shadow">
            <div className="card-body text-center">
              <h5 className="card-title mb-4">Quick Actions</h5>
              <div className="btn-group btn-group-lg d-flex flex-wrap justify-content-center" role="group">
                <button 
                  type="button" 
                  className="btn btn-primary mx-2 mb-2"
                  onClick={onPrimaryClick}
                >
                  Track Package
                </button>
                <button 
                  type="button" 
                  className="btn btn-success mx-2 mb-2"
                  onClick={onSuccessClick}
                >
                  Ship Now
                </button>
                <button 
                  type="button" 
                  className="btn btn-danger mx-2 mb-2"
                  onClick={onDangerClick}
                >
                  Get Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ButtonGroup;