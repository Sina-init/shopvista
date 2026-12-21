import { useEffect, useState } from 'react'
import CustomersTableCss from "./CustomersTable.module.css"

const getSegmentBadge = (index) => {
        if (index % 3 === 0) {
            return <span className={`d-flex justify-content-center align-items-center badge bg-success-subtle text-success border border-success-subtle px-3 py-2 mx-auto ${CustomersTableCss.segment}`}>VIP</span>;
        } else if (index % 2 === 0) {
            return <span className={`d-flex justify-content-center align-items-center badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 mx-auto ${CustomersTableCss.segment}`}>Regular</span>;
        } else {
            return <span className={`d-flex justify-content-center align-items-center badge bg-secondary-subtle text-secondary border border-secondary-subtle px-3 py-2 mx-auto ${CustomersTableCss.segment}`}>New</span>;
        }
    };

export default function CustomersTable() {
    const[users,setUsers]=useState([])
    useEffect(()=>{
        fetch("https://dummyjson.com/users")
        .then(result=>result.json())
        .then(final=>setUsers(final.users))
        .catch(error=>console.error("Failed to fetch users:",error))
    },[])
  return (
    <div className='bg-white rounded-3 shadow-sm overflow-hidden p-3'>
        <div className='table-responsive'>
            <table className={`table align-middle text-center ${CustomersTableCss.table}`}>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Orders</th>
                  <th scope="col">Total Spent</th>
                  <th scope="col">Phone Number</th>
                  <th scope="col">Segment</th>
                </tr>
              </thead>
              <tbody>
                {
                    users.map((item,index)=>{
                        return(
                            <tr key={item.id}>
                                <td>
                                    <div className='d-flex align-items-center'>
                                        <img  src={item.image}  alt={`${item.firstName} ${item.lastName}`} width={50} height={50} className={`rounded-circle me-2 ${CustomersTableCss.image}`} />
                                        <span className={`${CustomersTableCss.nowrap}`}>{item.firstName} {item.lastName}</span>
                                    </div>
                                    
                                </td>
                                <td>{item.email}</td>
                                <td>{(item.id*3)%20+3}</td>
                                <td>${(item.id*3200+20000).toLocaleString()}</td>
                                <td className={`${CustomersTableCss.nowrap}`}>{item.phone}</td>
                                <td>{getSegmentBadge(index)}</td>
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
