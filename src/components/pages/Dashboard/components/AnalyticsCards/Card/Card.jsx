import cardsCss from "./Card.module.css"

export default function Card({bgIcon,iconColor,icon,title,value,isPositive="",change="",option="",showButton=""}) {
  const isBgColorCode = bgIcon.startsWith("#") || bgIcon.startsWith("rgb");
  const isTextColorCode = iconColor.startsWith("#") || iconColor.startsWith("rgb");
  return (
  
        <div  className={`d-flex align-items-start p-3 bg-white rounded-3 h-100 w-100 shadow-sm`}>
          <div style={{backgroundColor: isBgColorCode ? bgIcon : undefined,color: isTextColorCode ? iconColor : undefined,}} className={`d-flex justify-content-center align-items-center rounded-circle me-2 me-md-3 flex-shrink-0 ${!isBgColorCode ? bgIcon : ""} ${!isTextColorCode ? iconColor : ""} ${cardsCss.icon} `}>
            {icon}
          </div>
          <div className={`overflow-hidden`}>
            <span className='d-block small opacity-50 my-1 text-truncate'>{title}</span>
            <p className={`fs-4 fw-semibold mb-1`}>{value}</p>
            <p className={`${isPositive?"text-success":"text-danger"} mb-0`}>{change}</p>
            <p className={`small opacity-50 mb-0`}>{option}</p>
            {showButton && <button className='btn bg-primary mt-3 mb-1 px-3 px-xl-4 text-white'>Withdraw</button>}
          </div>
        </div>

  )
}
