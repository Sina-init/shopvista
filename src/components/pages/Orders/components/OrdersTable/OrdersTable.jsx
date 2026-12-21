import ordersTableCss from "./OrdersTable.module.css"

const getStatusBadge = (status) => {
  switch (status?.toLowerCase()) {
    case 'completed':
      return 'bg-success-subtle text-success';
    case 'pending':
      return 'bg-warning-subtle text-warning-emphasis';
    case 'cancelled':
      return 'bg-danger-subtle text-danger';
    default:
      return 'bg-secondary-subtle text-secondary';
  }
};

export default function OrdersTable({ orders = [], loading = false }) {
  if (loading) {
    return (
      <div className="text-center py-5 bg-white rounded-3 shadow-sm">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-5 bg-white rounded-3 shadow-sm text-muted">
        No orders found.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3 shadow-sm border overflow-hidden">
      <div className="table-responsive">
        <table className= {`table table-hover align-middle mb-0 ${ordersTableCss.table}`}>
          <thead className="table-light border-bottom">
            <tr className="text-muted small text-uppercase">
              <th scope="col" className= {`ps-4 ${ordersTableCss.nowrap}`}>Order ID</th>
              <th scope="col" className= {` ${ordersTableCss.nowrap}`}>Customer ID</th>
              <th scope="col">Items</th>
              <th scope="col">Total</th>
              <th scope="col">Status</th>
              <th scope="col" className="text-center pe-4 ">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const status = order.status || (order.id % 3 === 0 ? 'cancelled' : order.id % 2 === 0 ? 'completed' : 'pending');
              return (
                <tr key={order.id}>
                  <td className="ps-4 fw-bold text-primary">#ORD-{order.id}</td>
                  <td>User #{order.userId}</td>
                  <td>
                    <span className={`text-muted ${ordersTableCss.nowrap}`} >{order.totalQuantity || order.totalProducts} items</span>
                  </td>
                  <td className="fw-semibold">
                    ${order.total?.toLocaleString()}
                  </td>
                  <td>
                    <span className={`badge rounded-pill px-2.5 py-1.5 ${getStatusBadge(status)}`}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </span>
                  </td>
                  <td className="pe-4 text-center">
                    <button className={`btn btn-sm btn-outline-secondary rounded-2 ${ordersTableCss.nowrap}`} >
                      View Details
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
