import { useEffect, useState } from 'react'
import productTableCss from "./ProductTable.module.css"


 const getStatusBadge=(stock)=>{
    if(stock==0){
        return <span className="badge bg-danger-subtle text-danger border border-danger-subtle px-3 py-2">Out of Stock</span>
    }
    else if(stock<10){
        return <span className="badge bg-warning-subtle text-warning border border-warning-subtle px-3 py-2">Low Stock</span>
    } 
    else {
        return <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-2">In Stock</span>
    } 
}
export default function ProductTable() {
    const[products,setProducts]=useState([])
    useEffect(()=>{
        fetch("https://dummyjson.com/products?limit=30")
        .then(result=>result.json())
        .then(final=>setProducts(final.products))
        .catch(error=>console.error("Failed to fetch products:",error))
    },[])
  return (
    <div className='bg-white rounded-3 shadow-sm overflow-hidden'>
        <div className='table-responsive'>
            <table className="table align-middle">
              <thead>
                <tr>
                  <th scope="col" className={`${productTableCss.productColumn}`}>Product</th>
                  <th scope="col">SKU</th>
                  <th scope="col">Category</th>
                  <th scope="col">Price</th>
                  <th scope="col">Stock</th>
                  <th scope="col">Status</th>
                  <th scope="col">Updated</th>
                  <th scope="col">Actions</th>
                </tr>
              </thead>
              <tbody>
                {
                    products.map((item)=>{
                        return(
                            <tr key={item.id}>
                                <td>
                                  <div className='d-flex'>
                                      <div className='d-flex justify-content-center align-items-center bg-light me-2'>
                                        <img src={item.thumbnail} alt={item.title} className={`${productTableCss.image}`} /></div>
                                      <div>
                                          <h3 className='mb-0 fs-6'>{item.title}</h3>
                                          <span>{item.brand}</span>
                                          <span className='d-block small'><i className="bi bi-star-fill me-1" style={{ color: '#f5b301' }}></i>{item.rating}</span>
                                      </div>
                                  </div>
                                </td>
                                <td>{item.sku}</td>
                                <td>{item.category}</td>
                                <td>{item.price}</td>
                                <td>{item.stock}</td>
                                <td>{getStatusBadge(item.stock)}</td>
                                <td>_</td>
                                <td>_</td>
                            </tr>
                        )
                    })
                }
              </tbody>
            </table>
        </div>
        
    </div>
  )
}
