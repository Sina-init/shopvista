import { useEffect, useState } from 'react'
import AnalyticsCards from './components/AnalyticsCards/AnalyticsCards'
import AnalyticsChart from './components/AnalyticsChart/AnalyticsChart'
import { analyticsData } from './data/analyticsData';
import TopSellingProducts from './components/TopSellingProducts/TopSellingProducts';
import RecentOrders from './components/RecentOrders/RecentOrders';
import SelectRow from './components/SelectRow/SelectRow';
import Header from '../../layout/header/Header';

const RANGE_LABELS = {
  '7days': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  '30days': ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
  '90days': ['Oct', 'Nov', 'Dec'],
  'year': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
};


export default function Dashboard() {
    const [carts,setCarts]=useState([])
    const [selectedRange, setSelectedRange] = useState('30days');
    const handleRangeChange = (e) => {
      setSelectedRange(e.target.value);
    };


    useEffect(()=>{
      fetch("https://dummyjson.com/carts?limit=12")
      .then(result=>result.json())
      .then(final=>setCarts(final.carts || []))
      .catch(error=>console.error("Failed to fetch carts:",error))
    },[])

    const currentLabels = RANGE_LABELS[selectedRange] || RANGE_LABELS['30days'];
  
    const chartData = currentLabels.map((label, index) => {
    const cart = carts[index % (carts.length || 1)] || {};
    return {
      month: label, 
      revenue: Math.round(cart.total || (index + 1) * 350),
      orders: cart.totalQuantity || (cart.totalProducts ? cart.totalProducts * 2 : (index + 2) * 5)
    };
  });


  const currentStats = analyticsData[selectedRange]?.cards;
  return (
    <>
      <Header></Header>
      <div className='offset-lg-2 my-3'>
        <div className='mb-3'><SelectRow h2="Dashboard" span="Track your performance and grow your business" selectedRange={selectedRange} onChange={handleRangeChange}></SelectRow></div>
        {/* design check */}
        <AnalyticsCards statsData={currentStats}></AnalyticsCards>
        <div className='container-fluid'>
          <div className='row g-2 mt-2'>
              <div className='col-12 col-xl-8 '>
                <div className='mb-4'>
                  <AnalyticsChart chartData={chartData} chartHeight={"300px"}></AnalyticsChart>
                </div>
                <div>
                  <RecentOrders></RecentOrders>
                </div>
              </div>
              <div className='col-12 col-xl-4'>
                <TopSellingProducts></TopSellingProducts>
              </div>
              
          </div>
        </div>
      </div>
    </>
  )
}
