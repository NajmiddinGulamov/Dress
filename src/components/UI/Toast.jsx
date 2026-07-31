import React, { useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import './Toast.css';

const Toast = () => {
  const { toasts } = useContext(ShopContext);

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map(toast => {
        let Icon = Info;
        if (toast.type === 'success') Icon = CheckCircle;
        if (toast.type === 'error') Icon = AlertCircle;

        return (
          <div key={toast.id} className={`toast-item ${toast.type}`}>
            <span className="toast-icon-wrap">
              <Icon size={18} />
            </span>
            <p className="toast-message">{toast.message}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Toast;
