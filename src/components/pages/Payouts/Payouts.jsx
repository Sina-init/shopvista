import  { useState } from 'react'
import Header from '../../layout/header/Header'
import SelectRow from '../Dashboard/components/SelectRow/SelectRow'
import Card from '../Dashboard/components/AnalyticsCards/Card/Card';
import PayoutsChart from './components/PayoutsChart/PayoutsChart';
import PayoutsTable from './components/PayoutsTable/PayoutsTable';




const payoutsCardsData = [
  {
    id: 1,
    title: "Available Balance",
    value: "$14,850.00",
    change: "+15.2%",
    isPositive: true,
    icon: <i className="bi bi-wallet2 fs-5"></i>,
    bgIcon: "bg-success-subtle",
    iconColor: "text-success"
  },
  {
    id: 2,
    title: "Pending Clearance",
    value: "$3,420.50",
    change: "-4.1%",
    isPositive: false,
    icon: <i className="bi bi-hourglass-split fs-5"></i>,
    bgIcon: "bg-warning-subtle",
    iconColor: "text-warning"
  },
  {
    id: 3,
    title: "Total Withdrawn",
    value: "$98,240.00",
    change: "+22.5%",
    isPositive: true,
    icon: <i className="bi bi-check2-circle fs-5"></i>,
    bgIcon: "bg-primary-subtle",
    iconColor: "text-primary"
  },
  {
    id: 4,
    title: "Next Payout",
    value: "$5,120.00",
    change: "+8.0%",
    isPositive: true,
    icon: <i className="bi bi-calendar2-event fs-5"></i>,
    bgIcon: "bg-info-subtle",
    iconColor: "text-info"
  }
];


export default function Payouts() {

    const [selectedRange, setSelectedRange] = useState('30days');
    const handleRangeChange = (e) => {
      setSelectedRange(e.target.value);
    };
    
  return (
    <div>
      <Header></Header>
      <div className='container-fluid'>
        <div className='row'>
          <div className='col-12 col-lg-10 offset-lg-2 p-3'>
            <div className='mt-2'><SelectRow h2="Payouts" span="Track your earnings and transfers" selectedRange={selectedRange} onChange={handleRangeChange} showSelect={false}></SelectRow></div>
            <div className='row g-3 mt-2'>
                {
                payoutsCardsData.map((item)=>{
                   return(
                     <div key={item.id} className='col-12 col-sm-6 col-lg-3'>
                        <Card bgIcon={item.bgIcon} iconColor={item.iconColor} icon={item.icon} title={item.title} value={item.value} isPositive={item.isPositive} change={item.change} showButton={item.id==1 && true}></Card>
                    </div>
                   )
                })
                }
                <div className='col-12'>
                    <PayoutsChart></PayoutsChart>
                </div>
                <div>
                  <PayoutsTable></PayoutsTable>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
