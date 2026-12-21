import { useState } from 'react'
 const data=[
  {
    name:"Dior",
    supportEmail:"Dior@gmail.com",
    phoneNumber:"+49 12213223111",
    storeId:10,
  }
 ]
export default function StoreSettings() {
    const[storeName,setStoreName]=useState(data[0].name)
    const[email,setEmail]=useState(data[0].supportEmail)
    const[phone,setPhone]=useState(data[0].phoneNumber)
    const[storeId,setStoreId]=useState(data[0].storeId)
    const[text,setText]=useState("“Dior: The essence of elegance.”")
  return (
    <div>
      <h3>Store Settings</h3>
      <span className='d-block text-muted small'>Manage your store details and preferences.</span>
      <div className='bg-white rounded-2 p-4 mt-3'>
        <div className='container-fluid mt-5'>
          <div className='row d-flex align-items-center gap-2'>
              <div className='col-12 col-md-6 col-lg-5 m-1' style={{height:60}}>
                <label htmlFor='storeName' className='mb-1 d-block'>Store Name</label>
                <input type='text' value={storeName} id="storeName" className='w-100 p-1 fs-6' onChange={(e)=>setStoreName(e.target.value)}></input>
              </div>
              <div className='col-12 col-md-6 col-lg-5 m-1' style={{height:60}}>
                <label htmlFor='emailAddress' className='mb-1 d-block'>Email Address</label>
                <input type='email' value={email} id="emailAddress" className='w-100 p-1 fs-6' onChange={(e)=>setEmail(e.target.value)}></input>
              </div>
              <div className='col-12 col-md-6 col-lg-5 m-1 mt-3' style={{height:60}}>
                <label htmlFor='phoneNumber' className='mb-1 d-block'>Phone Number</label>
                <input type='tel' value={phone} id="phoneNumber" className='w-100 p-1 fs-6' onChange={(e)=>setPhone(e.target.value)}></input>
              </div>
              <div className='col-12 col-md-6 col-lg-5 m-1 mt-3' style={{height:60}}>
                <label htmlFor='storeId' className='mb-1 d-block'>Store ID</label>
                <input type='text' value={storeId} id="storeId" className='w-100 p-1 fs-6' onChange={(e)=>setStoreId(e.target.value)}></input>
              </div>
              <div className='col-12 mt-3'>
                <label htmlFor='textArea' className='d-block mb-1'>Bio</label>
                <textarea id='textArea' className='w-100' style={{height:200}} value={text} onChange={(e)=>setText(e.target.value)}></textarea>
              </div>
          </div>
          <div className='row d-flex'>
             <button type='button' className='d-flex justify-content-center align-items-center btn bg-primary text-white px-3 py-2 w-auto ms-3 my-3' >Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  )
}
