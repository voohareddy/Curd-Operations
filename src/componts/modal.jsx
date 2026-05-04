import React from "react";

function Modal({ 
  show, 
  onClose, 
  title, 
  children, 
  onSave, 
  saveText = "Submit",
  size = "md" // sm, md, lg
}) {
  if (!show) return null;

  const sizeClass = {
    sm: "modal-sm",
    md: "",
    lg: "modal-lg"
  }[size];

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className={`modal-dialog ${sizeClass}`}>
        <div className="modal-content">
          <div className="modal-header">
            <h4 className="modal-title">{title}</h4>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>

          <div className="modal-body">
            {children}
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onSave}
            >
              {saveText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Modal;