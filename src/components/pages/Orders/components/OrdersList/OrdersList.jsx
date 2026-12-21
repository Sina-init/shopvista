const statusTabs = [
  { key: 'all', label: 'All Orders' },
  { key: 'completed', label: 'Completed' },
  { key: 'pending', label: 'Pending' },
  { key: 'cancelled', label: 'Cancelled' },
];


export default function OrdersList({ activeStatus, onStatusChange, counts = {} }) {
    
  return (
    <div>
      <div className='d-flex align-items-center gap-2 p-2 flex-wrap'>
        {statusTabs.map((item) => {
          const count = counts[item.key] || 0;
          const isActive = activeStatus === item.key;
          return (
            <button key={item.key} className={`btn border-0 px-3 py-2 fw-medium rounded-3 ${isActive   ? 'bg-primary text-white shadow-sm' : 'bg-light text-secondary'}`} onClick={() => onStatusChange?.(item.key)}>
              <span>{item.label}</span>
              <span className={`ms-2 badge rounded-pill ${isActive ? 'bg-white text-primary' : 'bg-secondary text-white'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
