import selectRowProductsCss from './SelectRowProducts.module.css'

export default function SelectRowProducts(props) {
  return (
    <div className='d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3'>
      <div className='ms-4'>
          <h2 className=' h2 fs-3 fs-md-4 fw-semibold mb-1'>{props.h2}</h2>
          <span className={`text-muted ${selectRowProductsCss.span}`}>{props.span}</span>
      </div>
    <button className={`d-flex justify-content-center align-items-center btn bg-primary text-white  me-3 mx-auto  ${selectRowProductsCss.button}`}>+ Add Product</button>
    </div>
  )
}
