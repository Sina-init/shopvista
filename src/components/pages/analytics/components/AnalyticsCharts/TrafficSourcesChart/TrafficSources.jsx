import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

const data = [
  { source: "Direct", part: 42.5 },
  { source: "Organic Search", part: 19.0 },
  { source: "Social Media", part: 21.0 },
  { source: "Referral", part: 10.0 },
  { source: "Other", part: 7.5 }
]

const COLORS = ['#4b95f7', '#7ab974', '#d65b5b', '#445566', '#b86fd4']

export default function TrafficSources() {
  return (
    <div className='p-2'>
      <h3 className='fs-4 mt-2 ms-1'>Traffic Sources</h3>
      <div className='d-flex flex-column flex-xl-row align-items-center'>
        <div className='w-100' style={{ height: 260, minWidth: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} dataKey="part" nameKey="source"
                cx="50%" cy="50%" outerRadius="80%">
                {data.map((item, index) => (
                  <Cell key={item.source} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <ul className='list-unstyled mb-0 d-flex flex-wrap justify-content-center flex-xl-column gap-2 gap-xl-3 px-3 pb-3'>
          {data.map((item, index) => (
            <li key={item.source} className='d-flex align-items-center gap-2 small text-nowrap'>
              <span className='d-inline-block rounded-circle flex-shrink-0'
                style={{ width: 10, height: 10, backgroundColor: COLORS[index] }}></span>
              {item.source}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}