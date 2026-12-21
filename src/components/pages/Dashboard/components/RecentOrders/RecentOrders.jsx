import { useEffect, useState } from 'react'

export default function RecentOrders() {
    const[orders,setOrders]=useState([])
    useEffect(()=>{
        fetch('https://dummyjson.com/carts?limit=10')
        .then(result=>result.json())
        .then(final=>setOrders(final.carts))
        .catch(error=>console.error("Failed to fetch carts:",error))
    },[])
  return (
    <div className='table-responsive'>
        <div className='d-flex justify-content-between align-items-center bg-white p-2'>
            <span className='fw-bold'>Recent Orders</span>
            <button className='btn btn-link text-decoration-none fs-6'>View All</button>
        </div>    
        <table className="table">
            <thead className='table-secondary'>
              <tr>
                <th scope="col">OrderId</th>
                <th scope="col">User Id</th>
                <th scope="col">Date</th>
                <th scope="col">Total</th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {
                orders.map((item)=>{
                    return(
                    <tr key={item.id}>
                      <th scope="row">#ORD-{item.id}</th>
                      <td>{item.userId}</td>
                      <td>Oct 24.2026</td>
                      <td>{item.total}</td>
                      <td><span className='badge bg-success-subtle text-success'>Delivered</span></td>
                    </tr>
                    )
                })
              }
            </tbody>
        </table>
    </div>
  )
}
