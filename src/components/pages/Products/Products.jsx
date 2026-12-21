import  { useEffect, useState } from 'react'
import Header from '../../layout/header/Header'
import SelectRowProducts from './components/SelectRowProducts/SelectRowProducts'
import Card from '../Dashboard/components/AnalyticsCards/Card/Card';
import ProductTable from './components/ProductTable/ProductTable';


export default function Products() {
  const [productsInfo, setProductsInfo] = useState([]);
  
  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=20")
      .then(result => result.json())
      .then(final => setProductsInfo(final.products || []))
      .catch(error=>console.error("Failed to fetch products:",error))
  }, []);

  const totalCount = productsInfo.length > 0 ? productsInfo.length * 10 : 100;
  const activeCount = Math.round(totalCount * 0.9);
  const lowStockCount = Math.max(2, Math.round(totalCount * 0.07));
  const outOfStockCount = Math.max(1, totalCount - (activeCount + lowStockCount));

  const currentCards = [
    {
      id: 'total-products',
      title: 'Total Products',
      value: totalCount.toLocaleString(),
      change: '+5.4%',
      isPositive: true,
      icon: <i className="bi bi-box-seam fs-5"></i>,
      iconColor: '#0d6efd',
      bgIcon: 'rgba(13, 110, 253, 0.1)',
      option: 'Total catalog items',
    },
    {
      id: 'active-listings',
      title: 'Active Listings',
      value: activeCount.toLocaleString(),
      change: '+2.1%',
      isPositive: true,
      icon: <i className="bi bi-check-circle fs-5"></i>,
      iconColor: '#198754',
      bgIcon: 'rgba(25, 135, 84, 0.1)',
      option: 'Live on store',
    },
    {
      id: 'low-stock',
      title: 'Low Stock Alerts',
      value: lowStockCount.toLocaleString(),
      change: '-1.2%',
      isPositive: false,
      icon: <i className="bi bi-exclamation-triangle fs-5"></i>,
      iconColor: '#ffc107',
      bgIcon: 'rgba(255, 193, 7, 0.1)',
      option: 'Needs attention',
    },
    {
      id: 'out-of-stock',
      title: 'Out of Stock',
      value: outOfStockCount.toLocaleString(),
      change: '-0.5%',
      isPositive: true,
      icon: <i className="bi bi-slash-circle fs-5"></i>,
      iconColor: '#dc3545',
      bgIcon: 'rgba(220, 53, 69, 0.1)',
      option: 'Unavailable',
    }
  ];
  return (
    <div >
      <Header></Header>
      <div className='container-fluid'>
        <div className='row'>
          <div className='col-12 col-lg-10 offset-lg-2 mt-3'>
            <div className='mb-3'><SelectRowProducts h2="Products" span="Manage your product catalog"></SelectRowProducts></div>
            <div className='container-fluid'>
              <div className='row g-3'>
                {currentCards.map((item)=>{
                  return (
                    <div className='col-12 col-sm-6 col-lg-3' key={item.id}>
                       <Card bgIcon={item.bgIcon} iconColor={item.iconColor} icon={item.icon} title={item.title} value={item.value} isPositive={item.isPositive} change={item.change} option={item.option}></Card>
                    </div>
                  )
                })}

              </div>
              <div className='row mt-3'>
                <ProductTable></ProductTable>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  )
}
