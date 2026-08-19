import React from 'react';
import { useToast } from '../../context/ToastContext';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export default function Toast() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle2 size={20} className="text-success flex-shrink-0" />;
      case 'error':
        return <AlertCircle size={20} style={{ color: '#9C2A44' }} className="flex-shrink-0" />;
      case 'warning':
        return <AlertTriangle size={20} style={{ color: '#D4A319' }} className="flex-shrink-0" />;
      default:
        return <Info size={20} style={{ color: '#C87D38' }} className="flex-shrink-0" />;
    }
  };

  return (
    <div className="toast-container-custom" role="region" aria-label="Notifications">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast-item ${toast.type}`}
          role="status"
          aria-live="polite"
        >
          <div className="d-flex align-items-center gap-2">
            {getIcon(toast.type)}
            <span style={{ fontSize: '0.88rem', fontWeight: 600, color: '#2C1810' }}>
              {toast.message}
            </span>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            className="btn btn-link p-0 border-0 text-muted"
            style={{ minWidth: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
