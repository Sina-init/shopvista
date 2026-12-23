import analyticsChartCss from './AnalyticsChart.module.css'
import{
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from 'recharts'


export default function AnalyticsChart({chartData,chartHeight}) {
    const displayData= chartData || []
  return (
            <div className={`bg-white p-3`}>
                <span>Monthly Sales Performance</span>
                <div className='d-flex justify-content-end align-items-center gap-5 my-3'>
                    <span className={`small text-muted ${analyticsChartCss.text}`}><span className={`d-inline-block rounded-5 me-1 ${analyticsChartCss.blueBoxText1}`}></span>Revenue</span>
                    <span className={`small text-muted ${analyticsChartCss.text}`}><span className={`d-inline-block rounded-5 me-1 ${analyticsChartCss.greenBoxText2}`}></span>Orders</span>
                </div>
                <div className={`w-100 overflow-hidden`} style={{height:chartHeight}}>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={displayData} margin={{top:10, right:10,left:0, bottom:0}}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke='#f1f5f9'/>
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }}/>
                            <YAxis yAxisId="left" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }}tickFormatter={(val) => `$${val}`}/>
                            <YAxis yAxisId="right" orientation="right" width={35} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }}/>
                            <Tooltip />
                            <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="#0284C7" strokeWidth={2}fill="#E0F2FE" />
                            <Area yAxisId="right" type="monotone" dataKey="orders" stroke="#16A34A" strokeWidth={2} fill="#DCFCE7" name="Orders"/>
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
  )
}
