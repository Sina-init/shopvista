import PassPower from './components/PassPower/PassPower'
import Laptop from '../../../../../assets/svg/icons/laptop'
import securitySettingsCss from "./SecuritySettings.module.css"

export default function SecuritySettings() {
  return (
    <div>
      <h3>Security</h3>
      <span className='d-block text-muted small'>Protect your account and manage access</span>
      <div className='bg-white rounded-2 p-4 mt-3'>
        <h4>Change Password</h4>
        <label htmlFor='currentPassword' className='text-muted small mt-2 mb-1'>Current Password:</label>
        <PassPower showPower={false} id="currentPassword" name="currentPassword"></PassPower>
        <label htmlFor='newPassword' className='text-muted small mt-3 mb-1'>New Password:</label>
        <PassPower showPower={false} id="newPassword" name="newPassword"></PassPower>
        <label htmlFor='confirmPassword' className='text-muted small mt-3 mb-1'>Confirm New Password:</label>
        <PassPower showPower={true} id="confirmPassword" name="confirmPassword"></PassPower>
        <button type="button" className='btn bg-primary text-white mt-4'>Update Password</button>
      </div>
      <div className='bg-white mt-4 p-4'>
        <h4 >Two-Factor Authentication</h4>
        <div className='d-flex flex-column flex-md-row justify-content-between gap-3'>
          <span className='small text-muted'>Add an extra layer of security to your account.You'll need to enter a verification code in addition to your password when signing in.</span>
          <div className="form-check form-switch">
            <input className="form-check-input" type="checkbox" role="switch" style={{width:40,height:20}}/>
          </div>
        </div>
      </div>
      <div className='bg-white mt-4 p-4'>
        <h4>Active Sessions</h4>
        <span className='small text-muted'>Manage your active sessions and log out from other devices.</span>
        <div style={{backgroundColor:"#e8f1e08f"}} className='d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-3 p-3 mt-3'>
          <div className='d-flex align-items-center gap-3'>
            <Laptop></Laptop>
            <div>
              <span className= {`${securitySettingsCss.text}`} >MacBook Pro . Chrome . New York</span>
              <span className={`d-block text-muted ${securitySettingsCss.text}`}>Current session . Active</span>
            </div>
          </div>
          <button type='button' className= {`btn bg-white text-primary d-flex justify-content-center align-items-center ${securitySettingsCss.button}`}>Log out</button>
        </div>
      </div>
    </div>
  )
}
