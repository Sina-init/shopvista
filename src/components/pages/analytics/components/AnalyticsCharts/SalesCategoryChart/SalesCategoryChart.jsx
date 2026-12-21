import { Bar, BarChart, LabelList, ResponsiveContainer, XAxis, YAxis } from 'recharts'

const data=[
  {category:"Electronics",sales:32.4},
  {category:"Accessories",sales:21.3},
  {category:"Clothing",sales:19.5},
  {category:"Food",sales:18.2},
  {category:"Other",sales:0.8}
]
export default function SalesCategoryChart() {
  return (
    <div className='p-2'>
      <h3 className='fs-4 mt-2 ms-1'>Sales By Category</h3>
      <ResponsiveContainer width="100%" height={310}>
        <BarChart data={data} layout='vertical'>
          <XAxis type="number" hide></XAxis>
          <YAxis type="category" dataKey="category" width={100} axisLine={false} tickLine={false}></YAxis>
          <Bar dataKey="sales" fill='#1ca2e6' barSize={23}>
            <LabelList dataKey="sales" position="right" formatter={value=>`${value}%`}></LabelList>
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
