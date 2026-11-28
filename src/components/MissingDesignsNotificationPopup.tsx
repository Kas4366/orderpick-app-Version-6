import { X, AlertTriangle } from 'lucide-react';
import { MissingDesignOrder } from '../services/customDesignCheckService';

interface MissingDesignsNotificationPopupProps {
  isOpen: boolean;
  missingOrders: MissingDesignOrder[];
  onDismiss: () => void;
}

export function MissingDesignsNotificationPopup({
  isOpen,
  missingOrders,
  onDismiss,
}: MissingDesignsNotificationPopupProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full mx-4 relative">
        <button
          onClick={onDismiss}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Missing Custom Designs</h3>
            <p className="text-sm text-gray-600">
              {missingOrders.length} {missingOrders.length === 1 ? 'order' : 'orders'} with no design file found
            </p>
          </div>
        </div>

        <div className="border border-gray-200 rounded-lg max-h-64 overflow-y-auto mb-4">
          <ul className="divide-y divide-gray-100">
            {missingOrders.map((order, index) => (
              <li
                key={`${order.orderNumber}-${order.veeqoOrderId ?? index}`}
                className="px-4 py-2 flex items-center justify-between gap-4 text-sm"
              >
                <span className="font-medium text-gray-800">{order.orderNumber}</span>
                <span className="text-gray-500 whitespace-nowrap">Veeqo: {order.veeqoOrderId}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={onDismiss}
          className="w-full px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors font-medium"
        >
          Close
        </button>
      </div>
    </div>
  );
}
