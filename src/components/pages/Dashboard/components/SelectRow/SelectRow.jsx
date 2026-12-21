import selectRowCss from './SelectRow.module.css'
export default function SelectRow({selectedRange,onChange,h2,span,showSelect=true}) {

  return (
    <div className='d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-2'>
      <div className='mx-3 ms-sm-4'>
        <h2 className='h2 fs-3 fs-md-4 fw-semibold mb-1'>{h2}</h2>
        <span className={`text-muted ${selectRowCss.span}`}>{span}</span>
      </div>

      {showSelect && <select className={`form-select form-select-sm text-center mx-3 me-sm-4 rounded-4 my-2 ${selectRowCss.select}`} value={selectedRange} onChange={onChange} name='timePeriod' id='timePeriod'>
        <option value="7days">Last 7 Days</option>
        <option value="30days">Last 30 Days</option>
        <option value="90days">Last 3 Months</option>
        <option value="year">This Year</option>
      </select>}
    </div>
  )
}