import { useEffect, useState } from 'react'
import topSellingProductsCss from "./TopSellingProducts.module.css"



export default function TopSellingProducts() {
  const[products,setProducts]=useState([])
  useEffect(()=>{
    fetch('https://dummyjson.com/products?sortBy=rating&order=desc&limit=6')
    .then(result=>result.json())
    .then(final=>setProducts(final.products))
    .catch(error=>console.error("Failed to fetch products:",error))
  },[])
  return (
    <>
        <div className='bg-white p-3'>
            <div className='d-flex justify-content-between align-items-center mb-3'>
              <h3 className='fs-6'>Top Selling Products</h3>
              <button className={`btn btn-link ${topSellingProductsCss.button} text-decoration-none text-primary small`}>View All</button>
            </div>
            {products.map((item)=>{
              return(
              <div key={item.id} className={`d-flex ${topSellingProductsCss.product} p-2`}>
                <div className={`bg-light me-3`}>
                  <img className={`${topSellingProductsCss.image}`} src={item.thumbnail} alt={item.title}/>
                </div>
                <div className='flex-grow-1 me-3'>
                  <h3 className='fs-6 mb-0'>{item.title}</h3>
                  <div className='d-flex justify-content-between'>
                    <div>
                      <span className={`text-muted opacity-50 ${topSellingProductsCss.text1}`}>Stock:{item.stock}</span>
                      <span className={`d-block text-muted opacity-50 ${topSellingProductsCss.text1}`}>${item.price}</span>
                    </div>
                    <div>
                      <span className={`${topSellingProductsCss.text2}`}>${item.price}</span>
                      {/* profit or loss */}
                      <span className={`d-block text-success ${topSellingProductsCss.text3}`}>+18.54%</span>
                    </div>
                  </div>
                </div>
            </div>
              )
            })}
            
        </div>
    </>
  )
}
