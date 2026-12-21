import { useEffect, useState } from 'react'
import payoutsTableCss from "./PayoutsTable.module.css"

export default function PayoutsTable() {
        const[data,setData]=useState([])

        useEffect(()=>{
          fetch("https://dummyjson.com/carts")
          .then(result=>result.json())
          .then(final=>setData(final.carts))
          .catch(error=>console.error("Failed to fetch carts:",error))
        },[])
  return (
    <div className="bg-white rounded-3 shadow-sm border overflow-hidden">
      <div className="table-responsive">
        <table className={`table table-hover align-middle text-center mb-0 ${payoutsTableCss.table}`}>
          <thead className="table-light border-bottom">
            <tr className="text-muted small text-uppercase">
              <th scope="col" className="ps-4">Date</th>
              <th scope="col" className={`text-center ${payoutsTableCss.nowrap}`}>Payout ID</th>
              <th scope="col">Method</th>
              <th scope="col">Amount</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {
                data.map((item)=>{
                    const method=item.id%5===0?"Bank Transfer":item.id%2===0?"Paypal":"In Person"
                    const status=item.id%6===0?"pending":"completed"
                    const year="2026"
                    const months=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
                    const month=months[item.id%12]
                    const day=(item.id * 3) % 28 + 1;
                    
                    return(
                        <tr key={item.id}>
                             <td className={`ps-4 fw-bold ${payoutsTableCss.nowrap}`} >{`${month} ${day}. ${year}`}</td>
                             <td className={`text-center ${payoutsTableCss.nowrap}`}>{item.id}</td>
                             <td>{method}</td>
                             <td>${item.total}</td>
                             <td>{status}</td>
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
