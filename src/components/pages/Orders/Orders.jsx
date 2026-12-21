import  { useEffect, useState } from 'react'
import Header from '../../layout/header/Header'
import SelectRow from '../Dashboard/components/SelectRow/SelectRow'
import Card from '../Dashboard/components/AnalyticsCards/Card/Card';
import OrdersList from './components/OrdersList/OrdersList';
import OrdersTable from './components/OrdersTable/OrdersTable';



export default function Orders() {
  const[selectedRange,setSelectedRange]=useState("30days");
  const handleRangeChange=e=>setSelectedRange(e.target.value)
  const[cardsInfo,setCardsInfo]=useState([])
  
  useEffect(()=>{
    fetch("https://dummyjson.com/carts")
    .then(result=>result.json())
    .then(final=>setCardsInfo(final.carts || []))
    .catch(error=>console.error("Failed to fetch carts:",error))
  },[])

    const [activeStatus, setActiveStatus] = useState('all');


  const getOrderStatus = (order) => {
  if (order.status) {
    return order.status
  }

  if (order.id % 3 === 0) {
    return 'cancelled'
  }

  if (order.id % 2 === 0) {
    return 'completed'
  }

  return 'pending'
}


  const counts = {
    all: cardsInfo.length,

    completed: cardsInfo.filter(
      order => getOrderStatus(order) === 'completed'
    ).length,

    pending: cardsInfo.filter(
      order => getOrderStatus(order) === 'pending'
    ).length,

    cancelled: cardsInfo.filter(
      order => getOrderStatus(order) === 'cancelled'
    ).length,
  }


  const currentCards = [
    {
      id: 'total',
      title: 'Total Orders',
      value: counts.all.toLocaleString(),
      change: '+14.2%',
      isPositive: true,
      icon: <i className="bi bi-bag-check fs-5"></i>,
      iconColor: '#0d6efd',
      bgIcon: 'rgba(13, 110, 253, 0.1)',
    },

    {
      id: 'pending',
      title: 'Pending Orders',
      value: counts.pending.toLocaleString(),
      change: '-3.1%',
      isPositive: true,
      icon: <i className="bi bi-hourglass-split fs-5"></i>,
      iconColor: '#ffc107',
      bgIcon: 'rgba(255, 193, 7, 0.1)',
    },

    {
      id: 'completed',
      title: 'Completed',
      value: counts.completed.toLocaleString(),
      change: '+18.5%',
      isPositive: true,
      icon: <i className="bi bi-check2-circle fs-5"></i>,
      iconColor: '#198754',
      bgIcon: 'rgba(25, 135, 84, 0.1)',
    },

    {
      id: 'cancelled',
      title: 'Cancelled / Returned',
      value: counts.cancelled.toLocaleString(),
      change: '+1.8%',
      isPositive: false,
      icon: <i className="bi bi-arrow-counterclockwise fs-5"></i>,
      iconColor: '#dc3545',
      bgIcon: 'rgba(220, 53, 69, 0.1)',
    }
  ]

  const filteredOrders = cardsInfo.filter(order => {
    if (activeStatus === 'all') {
      return true
    }

    return getOrderStatus(order) === activeStatus
  })
  return (
    <div>
      <Header />
      <div className='offset-lg-2 p-3'> 
        <SelectRow h2="Orders" span="Manage and track your customer orders" selectedRange={selectedRange} onChange={handleRangeChange} />
        <div className="row g-3 mt-1">
          {currentCards.map((item) => (
            // design check
            <div key={item.id} className="col-12 col-sm-6 col-lg-3"> 
              <Card title={item.title} value={item.value} change={item.change} isPositive={item.isPositive} icon={item.icon} iconColor={item.iconColor} bgIcon={item.bgIcon}/>
            </div>
          ))}
        </div>
        <div className='my-3'>
          <OrdersList activeStatus={activeStatus}  onStatusChange={setActiveStatus}  counts={counts} />
        </div>
        <div>
          <OrdersTable orders={filteredOrders} ></OrdersTable>
        </div>
      </div>
        
    </div>
  )
}
