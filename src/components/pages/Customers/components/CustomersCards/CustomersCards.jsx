import Card from '../../../Dashboard/components/AnalyticsCards/Card/Card';
const customersCardsData = [
  {
    id: 1,
    title: "Total Customers",
    value: "208",
    change: "+12.4%",
    isPositive: true,
    icon: <i className="bi bi-people fs-5"></i>,
    bgIcon: "bg-primary-subtle",
    iconColor: "text-primary"
  },
  {
    id: 2,
    title: "Active Customers",
    value: "140",
    change: "+5.8%",
    isPositive: true,
    icon: <i className="bi bi-person-check fs-5"></i>,
    bgIcon: "bg-success-subtle",
    iconColor: "text-success"
  },
  {
    id: 3,
    title: "Repeat Customers",
    value: "100",
    change: "+2.1%",
    isPositive: true,
    icon: <i className="bi bi-arrow-repeat fs-5"></i>,
    bgIcon: "bg-warning-subtle",
    iconColor: "text-warning"
  },
  {
    id: 4,
    title: "New Customers",
    value: "50",
    change: "-1.5%",
    isPositive: false,
    icon: <i className="bi bi-person-plus fs-5"></i>,
    bgIcon: "bg-info-subtle",
    iconColor: "text-info"
  }
];

export default function CustomersCards() {
  return (
    <div className='container-fluid'>
      <div className='row g-3'>
      {
        customersCardsData.map((item)=>{
            return(
                <div className='col-12 col-sm-6 col-lg-3' key={item.id}>
                  <Card bgIcon={item.bgIcon} iconColor={item.iconColor} icon={item.icon} title={item.title} value={item.value} isPositive={item.isPositive} change={item.change}  option="vs. last month"></Card>
                </div>
            )
        })
      }
      </div>
    </div>
  )
}
