import  { useState } from 'react'
import navCss from "./Nav.module.css"
import Home from '../../../assets/svg/icons/home'
import Bag from '../../../assets/svg/icons/bag'
import Box from '../../../assets/svg/icons/box'
import BarChart from '../../../assets/svg/icons/barChart'
import Person from '../../../assets/svg/icons/person'
import Wallet from '../../../assets/svg/icons/wallet'
import Setting from '../../../assets/svg/icons/setting'
import { Link } from 'react-router-dom'


export default function Nav() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <button className={`d-lg-none ${navCss.hamburger}`} onClick={() => setIsOpen(!isOpen)}>☰</button>
      <nav  className={`${navCss.mobileNav} ${isOpen ? navCss.show : ''}`}>
        <div>
            <ul className='list-unstyled m-0 p-0'>
                <li><h2 className={`fw-semibold py-2 ${navCss.h2} mt-4`}>ShopVista</h2></li>
                <li><Link className={`text-decoration-none text-start mb-1 ${navCss.button}`} to="/" onClick={() => setIsOpen(false)}><Home></Home><span>Dashboard</span></Link></li>
                <li><Link className={`text-decoration-none text-start mb-1 ${navCss.button}`} to="/orders" onClick={() => setIsOpen(false)}><Bag></Bag><span>Orders</span></Link></li>
                <li><Link className={`text-decoration-none text-start mb-1 ${navCss.button}`} to="/products" onClick={() => setIsOpen(false)}><Box></Box><span>Products</span></Link></li>
                <li><Link className={`text-decoration-none text-start mb-1 ${navCss.button}`} to="/analytics" onClick={() => setIsOpen(false)}><BarChart></BarChart><span>Analytics</span></Link></li> 
                <li><Link className={`text-decoration-none text-start mb-1 ${navCss.button}`} to="/customers" onClick={() => setIsOpen(false)}><Person></Person><span>Customers</span></Link></li>
                <li><Link className={`text-decoration-none text-start mb-1 ${navCss.button}`} to="/payouts" onClick={() => setIsOpen(false)}><Wallet></Wallet><span>Payouts</span></Link></li>
                <li><Link className={`text-decoration-none text-start mb-1 ${navCss.button}`} to="/settings" onClick={() => setIsOpen(false)}><Setting></Setting><span>Settings</span></Link></li>
            </ul>
        </div>
      </nav>
      <nav className={`col-md-2 vh-100 d-none d-lg-block position-fixed start-0 top-0 ${navCss.nav}`}>
        <div>
            <ul className='list-unstyled m-0 p-0'>
                <li><h2 className={`fw-semibold py-2 ${navCss.h2}`}>ShopVista</h2></li>
                <li><Link className={`text-decoration-none text-start mb-1 ${navCss.button}`} to="/"><Home></Home><span>Dashboard</span></Link></li>
                <li><Link className={`text-decoration-none text-start mb-1 ${navCss.button}`} to="/orders"><Bag></Bag><span>Orders</span></Link></li>
                <li><Link className={`text-decoration-none text-start mb-1 ${navCss.button}`} to="/products"><Box></Box><span>Products</span></Link></li>
                <li><Link className={`text-decoration-none text-start mb-1 ${navCss.button}`} to="/analytics"><BarChart></BarChart><span>Analytics</span></Link></li> 
                <li><Link className={`text-decoration-none text-start mb-1 ${navCss.button}`} to="/customers"><Person></Person><span>Customers</span></Link></li>
                <li><Link className={`text-decoration-none text-start mb-1 ${navCss.button}`} to="/payouts"><Wallet></Wallet><span>Payouts</span></Link></li>
                <li><Link className={`text-decoration-none text-start mb-1 ${navCss.button}`} to="/settings"><Setting></Setting><span>Settings</span></Link></li>
            </ul>
        </div>
      </nav>
    </>
  )
}
