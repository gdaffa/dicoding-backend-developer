// Gunakan fungsi di bawah ini untuk menghasilkan id yang unik
function generateUniqueId() {
   return `_${Math.random().toString(36).slice(2, 9)}`;
}

// TODO: buatlah variabel yang menampung data orders
let orders = [];

// TODO: selesaikan fungsi addOrder
function addOrder(customerName, items) {
   orders.push({
      id: generateUniqueId(),
      customerName,
      items,
      totalPrice: items.reduce((sum, { price }) => sum + price, 0),
      status: "Menunggu",
   });
}

// TODO: selesaikan fungsi updateOrderStatus
function updateOrderStatus(orderId, status) {
   orders[orders.findIndex(({ id }) => orderId == id)].status = status;
}

// TODO: selesaikan fungsi calculateTotalRevenue dari order yang berstatus Selesai
function calculateTotalRevenue() {
   return orders.reduce(
      (sum, { totalPrice, status }) => sum + (status == "Selesai" ? totalPrice : 0), 0
   );
}

// TODO: selesaikan fungsi deleteOrder
function deleteOrder(orderId) {
   orders = orders.filter(({ id }) => orderId != id);
}

export { orders, addOrder, updateOrderStatus, calculateTotalRevenue, deleteOrder };
