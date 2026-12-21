import NavSettings from './components/NavSettings/NavSettings'
import Header from '../../layout/header/Header'
import ProfileSettings from './components/ProfileSettings/ProfileSettings';
import StoreSettings from './components/StoreSettings/StoreSettings';
import SecuritySettings from './components/SecuritySetting/SecuritySettings';
import { Navigate , Route, Routes } from 'react-router-dom';



export default function Settings() {


  return (
    <div>
        <Header showInput={false} value='Seller Dashboard'></Header>
        <div className='offset-lg-2 d-flex flex-column flex-md-row'>
          <div className='mx-3'>
            <NavSettings />
          </div>
          <div className='flex-grow-1 p-3 p-md-4' style={{minWidth:0}}>
            <Routes>
              <Route index element={<Navigate to="profile" replace />} />
              <Route path='profile' element={<ProfileSettings></ProfileSettings>}></Route>
              <Route path='store' element={<StoreSettings></StoreSettings>}></Route>
              <Route path='security' element={<SecuritySettings></SecuritySettings>}></Route>
            </Routes>
          </div>
            
        </div>
    </div>
      
  )
}
