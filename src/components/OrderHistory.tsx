import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

interface OrderHistoryProps {
  onBack: () => void;
}

export function OrderHistory({ onBack }: OrderHistoryProps) {
  const orders = useQuery(api.orders.getUserOrders);

  if (!orders) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-t-transparent" style={{ borderColor: '#c9954c', borderTopColor: 'transparent' }}></div>
      </div>
    );
  }

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'pending':
        return { backgroundColor: '#e4c789', color: '#563b27' };
      case 'accepted':
        return { backgroundColor: '#d9b879', color: '#563b27' };
      case 'rejected':
        return { backgroundColor: '#fffaf1', color: '#563b27', border: `1px solid #c9954c` };
      case 'completed':
        return { backgroundColor: '#f1e5d3', color: '#563b27', border: `1px solid #8b592d` };
      default:
        return { backgroundColor: '#fffaf1', color: '#563b27' };
    }
  };

  return (
    <div className="max-w-4xl mx-auto" style={{ color: '#563b27' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 transition-colors"
          style={{ color: '#563b27' }}
        >
          <span>←</span>
          <span>Back to Home</span>
        </button>
        
        <div className="text-center">
          <h1 className="text-4xl font-bold" style={{ color: '#563b27' }}>Order History</h1>
          <p style={{ color: '#8b592d' }}>Track your royal orders</p>
        </div>

        <div></div>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {orders.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📋</div>
            <h3 className="text-2xl font-bold mb-2" style={{ color: '#563b27' }}>No Orders Yet</h3>
            <p style={{ color: '#8b592d' }}>You haven't placed any orders yet. Start exploring our royal menu!</p>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order._id} className="rounded-2xl shadow-xl overflow-hidden" style={{ backgroundColor: '#fffaf1', border: `1px solid #c9954c` }}>
              <div className="p-6">
                <div className="flex flex-wrap items-start justify-between mb-4">
                  <div className="flex-1 min-w-0 mr-4">
                    <div className="flex items-center space-x-4 mb-2">
                      <h3 className="text-xl font-bold" style={{ color: '#563b27' }}>
                        {order.orderType === 'delivery' ? '🛸 Delivery Order' : '👑 Catering Service'}
                      </h3>
                      <span className="px-3 py-1 rounded-full text-sm font-semibold" style={getStatusStyle(order.status)}>
                        {order.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-sm" style={{ color: '#8b592d' }}>
                      {new Date(order._creationTime).toLocaleString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold" style={{ color: '#563b27' }}>LE{order.totalAmount.toFixed(2)}</div>
                  </div>
                </div>

                {/* Order Details */}
                <div className="rounded-lg p-4" style={{ backgroundColor: '#f1e5d3' }}>
                  {order.orderType === 'delivery' && order.items && (
                    <div>
                      {order.readyBy && (
                        <div className="mb-3 text-sm" style={{ color: '#8b592d' }}>
                          <strong style={{ color: '#563b27' }}>Ready By:</strong>{' '}
                          {new Date(order.readyBy).toLocaleString()}
                        </div>
                      )}
                      <h4 className="font-semibold mb-3" style={{ color: '#563b27' }}>Items Ordered</h4>
                      <div className="space-y-2">
                        {order.items.map((item, index) => (
                          <div key={index} className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="font-medium" style={{ color: '#563b27' }}>{item.name}</div>
                              <div className="text-sm" style={{ color: '#8b592d' }}>Quantity: {item.quantity}</div>
                              {item.customizations.length > 0 && (
                                <div className="text-xs" style={{ color: '#8b592d' }}>
                                  Customizations: {item.customizations.join(', ')}
                                </div>
                              )}
                            </div>
                            <div className="font-semibold" style={{ color: '#563b27' }}>LE{item.price.toFixed(2)}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {order.orderType === 'catering' && (
                    <div>
                      <h4 className="font-semibold mb-3" style={{ color: '#563b27' }}>Event Details</h4>
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <div><strong style={{ color: '#563b27' }}>Event Date:</strong> <span style={{ color: '#8b592d' }}>{order.eventDate}</span></div>
                          <div><strong style={{ color: '#563b27' }}>Location:</strong> <span style={{ color: '#8b592d' }}>{order.eventLocation}</span></div>
                          <div><strong style={{ color: '#563b27' }}>Guests:</strong> <span style={{ color: '#8b592d' }}>{order.guestCount}</span></div>
                        </div>
                        {order.cateringItems && (
                          <div>
                            <strong style={{ color: '#563b27' }}>Catering Items:</strong>
                            {order.cateringItems.map((item, index) => (
                              <div key={index} className="ml-2" style={{ color: '#8b592d' }}>
                                {item.item}: {item.quantity} servings
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {order.notes && (
                  <div className="mt-4 rounded-lg p-4" style={{ backgroundColor: '#f1e5d3' }}>
                    <h4 className="font-semibold mb-2" style={{ color: '#563b27' }}>Special Notes</h4>
                    <p className="text-sm" style={{ color: '#8b592d' }}>{order.notes}</p>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
