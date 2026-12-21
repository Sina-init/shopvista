
import { NavLink } from "react-router-dom"
import navSettingsCss from "./NavSettings.module.css"

export default function NavSettings() {
  return (
    <nav className={`${navSettingsCss.nav}`}>
        <h3 className='fw-semibold fs-4 mt-2'>Settings</h3>
        <ul className='list-unstyled d-flex flex-wrap gap-2 flex-md-column'>
            <li><NavLink className={({ isActive }) =>`${navSettingsCss.button} text-decoration-none ${isActive ? navSettingsCss.active : ""}`} to={"/settings/profile"} >Profile</NavLink></li>
            <li><NavLink className={({ isActive }) =>`${navSettingsCss.button} text-decoration-none ${isActive ? navSettingsCss.active : ""}`} to={"/settings/store"} >Store Settings</NavLink></li>
            <li><NavLink className={({ isActive }) =>`${navSettingsCss.button} text-decoration-none ${isActive ? navSettingsCss.active : ""}`} to={"/settings/security"} >Security</NavLink></li>
        </ul>
    </nav>
  )
}
