import { useEffect, useState } from 'react'
import AnalyticsCards from '../Dashboard/components/AnalyticsCards/AnalyticsCards'
import Header from '../../layout/header/Header'
import SelectRow from '../Dashboard/components/SelectRow/SelectRow';
import AnalyticsChart from '../Dashboard/components/AnalyticsChart/AnalyticsChart';
import { analyticsData } from '../Dashboard/data/analyticsData';
import SalesCategoryChart from './components/AnalyticsCharts/SalesCategoryChart/SalesCategoryChart';
import TrafficSources from './components/AnalyticsCharts/TrafficSourcesChart/TrafficSources';

const RANGE_LABELS = {
  '7days': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  '30days': ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
  '90days': ['Oct', 'Nov', 'Dec'],
  'year': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
};

export default function Analytics() {
    const [carts,setCarts]=useState([])
    const [selectedRange, setSelectedRange] = useState('30days');
    const handleRangeChange = (e) => {
      setSelectedRange(e.target.value);
    };


    useEffect(()=>{
      fetch("https://dummyjson.com/carts?limit=12")
      .then(result=>result.json())
      .then(final=>{
        setCarts(final.carts || [])
      })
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
    <div>
      <Header></Header>
      <div className="container-fluid">
        <div className="row">
          <div className='col-12 col-lg-10 offset-lg-2 mt-3'>
            <div className='mb-3'><SelectRow h2="Seller Analytics" span="Monitor sales performance and gain insights into your business" selectedRange={selectedRange} onChange={handleRangeChange}></SelectRow></div>
            <AnalyticsCards statsData={currentStats}></AnalyticsCards>
            <div className='container-fluid'>
                <div className='row g-2 mt-2'>
                    <div className='col-12 '>
                      <div className='mb-4' >
                        <AnalyticsChart chartData={chartData} chartHeight={"350px"}></AnalyticsChart>
                      </div>
                    </div>
                </div>
                <div className='row mt-2 g-4'>
                  <div className='col-12 col-md-6 '>
                    <div className='bg-white'>
                      <SalesCategoryChart></SalesCategoryChart>
                    </div>
                  </div>
                  <div className='col-12 col-md-6'>
                    <div className='bg-white'>
                      <TrafficSources></TrafficSources>
                    </div>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
