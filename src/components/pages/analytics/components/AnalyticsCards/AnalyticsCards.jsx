import AnalyticsCardsCss from "./AnalyticsCards.module.css"
const CARD_CONFIG = [
  {
    id: 1,
    title: 'Total Revenue',
    value: '$48,250',
    change: '+12.5%',
    isPositive: true,
    bgIcon: '#E0F2FE',
    iconColor: '#0284C7',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23"></line>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Total Orders',
    value: '1,284',
    change: '+8.2%',
    isPositive: true,
    bgIcon: '#DCFCE7',
    iconColor: '#16A34A',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
        <line x1="3" y1="6" x2="21" y2="6"></line>
        <path d="M16 10a4 4 0 0 1-8 0"></path>
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Conversion Rate',
    value: '3.42%',
    change: '-0.4%',
    isPositive: false,
    bgIcon: '#FEF3C7',
    iconColor: '#D97706',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
        <polyline points="17 6 23 6 23 12"></polyline>
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Avg. Order Value',
    value: '$37.58',
    change: '+4.1%',
    isPositive: true,
    bgIcon: '#F3E8FF',
    iconColor: '#9333EA',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2"></rect>
        <line x1="2" y1="10" x2="22" y2="10"></line>
      </svg>
    ),
  },
];
export default function AnalyticsCards({statsData}) {
  const displayData=statsData || []
  return (
    <>
     <div className='container-fluid'>
        <div className='row g-3'>
          {
            displayData.map((item,index)=>{
              const config=CARD_CONFIG[index] || CARD_CONFIG[0]
             return(
               <div key={index} className={`col-12 col-sm-6 col-lg-3`}>
                <div  className={`d-flex align-items-start p-3 bg-white rounded-3 h-100 w-100 shadow-sm`}>
                  <div style={{backgroundColor:config.bgIcon,color:config.iconColor}} className={`d-flex justify-content-center align-items-center rounded-circle me-2 me-md-3 flex-shrink-0 ${AnalyticsCardsCss.icon} `}>
                    {config.icon}
                  </div>
                  <div className={`overflow-hidden`}>
                    <span className='d-block small opacity-50 my-1 text-truncate'>{item.title}</span>
                    <p className={`fs-4 fw-semibold mb-1`}>{item.value}</p>
                    <p className={`${item.isPositive?"text-success":"text-danger"} mb-0`}>{item.change}</p>
                    <p className={`small opacity-50 mb-0`}>vs. last month</p>
                  </div>
                </div>
              </div>
             )
            })
          }
        </div>
     </div>
    </>
  )
}
