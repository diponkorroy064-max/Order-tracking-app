export const mockOrders = {
  DELAYED: {
    orderId: '#ORD-98231',
    status: 'Delayed in Transit',
    statusColor: 'bg-amber-100 text-amber-800 border-amber-300',
    estimatedDelivery: 'Updated ETA: Tomorrow, Oct 24',
    alertMessage: 'Your package is delayed due to severe weather conditions during transit. We are working to get it to you as soon as possible.',
    items: [
      { name: 'Wireless Noise-Canceling Headphones', price: '$129.00', qty: 1, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e' }
    ],
    timeline: [
      { label: 'Order Placed', date: 'Oct 20, 10:30 AM', completed: true },
      { label: 'Shipped', date: 'Oct 21, 02:15 PM', completed: true },
      { label: 'In Transit (Delayed)', date: 'Oct 22, 08:00 AM', completed: true, current: true, isWarning: true },
      { label: 'Out for Delivery', date: 'Pending', completed: false },
      { label: 'Delivered', date: 'Pending', completed: false }
    ]
  },
  NOT_RECEIVED: {
    orderId: '#ORD-88102',
    status: 'Delivered',
    statusColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    estimatedDelivery: 'Delivered on Oct 21, 4:30 PM',
    alertMessage: 'System shows delivered, but you haven\'t received it? Please check your porch/reception or report it below.',
    items: [
      { name: 'Ergonomic Mechanical Keyboard', price: '$89.00', qty: 1, image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3' }
    ],
    timeline: [
      { label: 'Order Placed', date: 'Oct 19, 09:00 AM', completed: true },
      { label: 'Shipped', date: 'Oct 20, 11:00 AM', completed: true },
      { label: 'Out for Delivery', date: 'Oct 21, 08:30 AM', completed: true },
      { label: 'Delivered', date: 'Oct 21, 04:30 PM', completed: true, current: true }
    ]
  },
  NO_TRACKING: {
    orderId: '#ORD-77419',
    status: 'Order Confirmed',
    statusColor: 'bg-blue-100 text-blue-800 border-blue-300',
    estimatedDelivery: 'Tracking information will be available soon',
    alertMessage: 'Your order has been received and is currently being processed by the seller. Carrier tracking will update within 24 hours.',
    items: [
      { name: 'Smart Fitness Watch v2', price: '$199.00', qty: 1, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30' }
    ],
    timeline: []
  }
};

