import React from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export const showToast = {
  success: (message) => {
    toast.custom((t) => (
      <div className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border ${
        t.visible ? 'animate-in fade-in slide-in-from-bottom-5' : 'animate-out fade-out slide-out-to-bottom-5'
      } bg-green-50 border-green-200 text-green-800`}>
        <CheckCircle size={20} className="text-green-600" />
        <span className="font-medium">{message}</span>
        <button onClick={() => toast.dismiss(t.id)} className="ml-auto">
          <X size={16} />
        </button>
      </div>
    ), { duration: 3000 });
  },
  error: (message) => {
    toast.custom((t) => (
      <div className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border ${
        t.visible ? 'animate-in fade-in slide-in-from-bottom-5' : 'animate-out fade-out slide-out-to-bottom-5'
      } bg-red-50 border-red-200 text-red-800`}>
        <AlertCircle size={20} className="text-red-600" />
        <span className="font-medium">{message}</span>
        <button onClick={() => toast.dismiss(t.id)} className="ml-auto">
          <X size={16} />
        </button>
      </div>
    ), { duration: 4000 });
  },
  info: (message) => {
    toast.custom((t) => (
      <div className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border ${
        t.visible ? 'animate-in fade-in slide-in-from-bottom-5' : 'animate-out fade-out slide-out-to-bottom-5'
      } bg-blue-50 border-blue-200 text-blue-800`}>
        <Info size={20} className="text-blue-600" />
        <span className="font-medium">{message}</span>
        <button onClick={() => toast.dismiss(t.id)} className="ml-auto">
          <X size={16} />
        </button>
      </div>
    ), { duration: 3000 });
  }
};

export const ToastContainer = () => (
  <Toaster position="bottom-right" />
);
