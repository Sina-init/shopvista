
import { useEffect, useState } from 'react'
import Notification from '../../../assets/svg/icons/notification'
import headerCss from "./Header.module.css"
import SearchBox from './components/SearchBox/SearchBox'

export default function Header({showInput=true,value=""}) {
  const[data,setData]=useState(null)
  useEffect(()=>{
    fetch('https://dummyjson.com/users/2')
    .then((result)=>result.json())
    .then(final=>{
      setData(final)
    })
    .catch(error=>console.error("Failed to fetch users:",error))
  },[])
  return (
    <>
        <header className='container-fluid'>
            <div className="row d-flex flex-column flex-md-row align-items-md-center justify-content-between mt-2 gy-1">
              {/* form search */}
              {showInput?<SearchBox></SearchBox>:
              <div className={`col-12 col-md-6 col-lg-5 order-2 order-md-1 offset-lg-2 ${headerCss.text}`}>
                <span className='col-lg-2'>{value}</span>
              </div>  }
              {/* notif & user */}
              <div className='d-flex justify-content-end align-items-center col-12 col-md-auto  order-1 order-md-2 ms-auto'>
                <button type='button' className='btn btn-link'><Notification color="black"></Notification></button>
                <div className='d-flex align-items-center gap-2 me-3 ms-2'>
                  <img className={`rounded-circle ${headerCss.avatar1} object-fit-cover`} src="https://github.com/mdo.png" alt="pic" />
                  <div>
                    <p className={`m-0 fw-semibold ${headerCss.nameUser}`}>{data ?`${data.firstName} ${data.lastName}`:'Loading...'}</p>
                    <p className={`m-0 small text-muted ${headerCss.userRole}`}>Top Seller</p>
                  </div>
                </div>
              </div>
            </div>
        </header>
    </>
  )
}
