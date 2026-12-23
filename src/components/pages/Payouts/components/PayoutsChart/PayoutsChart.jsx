import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    ResponsiveContainer,
    CartesianGrid,
    Tooltip
}  from "recharts"

const data = [
    { month: "Jan", earnings: 120 },
    { month: "Feb", earnings: 150 },
    { month: "Mar", earnings: 180 },
    { month: "Apr", earnings: 190 },
    { month: "May", earnings: 210 },
    { month: "Jun", earnings: 200 },
    { month: "Jul", earnings: 210 },
    { month: "Aug", earnings: 236 },
    { month: "Sep", earnings: 260 },
    { month: "Oct", earnings: 275 },
    { month: "Nov", earnings: 290 },
    { month: "Dec", earnings: 320 },
];
export default function PayoutsChart() {
  return (
    <div className='bg-white p-2 overflow-hidden' style={{width:"100%",height:"360px",margin:"0 auto"}}>
        <div className='mt-2 mb-1 ms-4 fs-5'>
            <span>Earnings Trend</span>
        </div>
        <ResponsiveContainer width="100%" height="90%" >
            <LineChart data={data} margin={{top: 10,right: 20,left: 10,bottom: 10}}>
                <CartesianGrid stroke='#e5e7eb' strokeDasharray="3 3" vertical={false} ></CartesianGrid>
                <XAxis dataKey="month" interval="preserveStartEnd" axisLine={false} tickLine={false} tick={{fill:"#6b7280",fontSize:"12"}}></XAxis>
                <YAxis axisLine={false} tickLine={false} tickFormatter={value=>`$${value}`} domain={[0, 350]} tick={{fill:"#6b7280",fontSize:"14"}}></YAxis>
                <Tooltip contentStyle={{backgroundColor: "#fff",border: "1px solid #e5e7eb",borderRadius: "8px",padding: "8px 12px" }} formatter={(value) => [`$${value}`, ""]} cursor={{stroke: "#d1d5db",strokeWidth: 1}}></Tooltip>
                <Line dataKey="earnings" stroke='#0d6efd' strokeWidth={3} dot={{r : 5}} type='monotone' activeDot={{ r: 6 }}></Line>
            </LineChart>
        </ResponsiveContainer>
    </div>
  )
}
