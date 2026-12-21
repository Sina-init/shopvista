import Nav from './components/layout/sidebar/Nav'
import Dashboard from './components/pages/Dashboard/Dashboard'
import Orders from './components/pages/Orders/Orders'
import Products from './components/pages/Products/Products'
import Analytics from './components/pages/analytics/Analytics'
import Payouts from './components/pages/Payouts/Payouts'
import Customers from './components/pages/Customers/Customers'
import Settings from './components/pages/Settings/Settings'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

export default function App() {
  return (
    <BrowserRouter>
      <Nav></Nav>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/products" element={<Products />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/payouts" element={<Payouts />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/settings/*" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  )
}
