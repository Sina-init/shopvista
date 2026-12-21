import { useEffect, useState } from 'react'
import profileSettingsCss from "./ProfileSettings.module.css"
import Camera from '../../../../../assets/svg/icons/camera'
export default function ProfileSettings() {

  const[name,setName]=useState('')
  const[email,setEmail]=useState('')
  const[phone,setPhone]=useState('')
  const[store,setStore]=useState("Audi")
  const[text,setText]=useState("Passionate seller focused on providing high-quality products and a great shopping experience. I value customer satisfaction, reliable service, and building long-term relationships with my customers.")
  useEffect(()=>{
    fetch('https://dummyjson.com/users/2')
    .then(result=>result.json())
    .then(final=>{
        setName(`${final.firstName} ${final.lastName}`)
        setEmail(final.email)
        setPhone(final.phone)
      })
    .catch(error=>console.error("Failed to fetch user:",error))
  },[])
 
  return (
    <div>
      <h3>Profile</h3>
      <span className='d-block text-muted small'>Update your personal information and store details.</span>
      <div className='bg-white rounded-2 p-4 mt-3'>
        <div className='d-flex align-items-center gap-3'>
          <img className={`rounded-circle ${profileSettingsCss.avatar1} object-fit-cover m-1`} src="https://github.com/mdo.png" alt="pic" />
          <div>
            <button type='button' className='d-flex align-items-center btn btn-outline-primary'><Camera></Camera>Change Photo</button>
            <span className='d-block small text-muted mt-1'>Recommended size:400 &times; 400px</span>
          </div>
        </div>
        <div className='container-fluid mt-5'>
          <div className='row d-flex align-items-center gap-2'>
              <div className='col-12 col-md-6 col-lg-5 m-1' style={{height:60}}>
                <label htmlFor='fullName' className='mb-1 d-block'>Full Name</label>
                <input type='text' value={name} id="fullName" className='w-100 p-1 fs-6' onChange={(e)=>setName(e.target.value)}></input>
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
                <label htmlFor='storeName' className='mb-1 d-block'>Store Name</label>
                <input type='text' value={store} id="storeName" className='w-100 p-1 fs-6' onChange={(e)=>setStore(e.target.value)}></input>
              </div>
              <div className='col-12 mt-3'>
                <label htmlFor='textArea' className='d-block mb-1'>Bio</label>
                <textarea id='textArea' className='w-100' style={{height:200}} value={text} onChange={(e)=>setText(e.target.value)}></textarea>
              </div>
          </div>
          <div className='row d-flex justify-content-end'>
             <button type='button' className='d-flex justify-content-center align-items-center btn bg-primary text-white px-3 py-2 w-auto me-2 my-3' >Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  )
}
