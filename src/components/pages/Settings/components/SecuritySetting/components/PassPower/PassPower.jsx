import  { useRef, useState } from 'react'
import EyeOpen from '../../../../../../../assets/svg/icons/eyeOpen'
import EyeClose from '../../../../../../../assets/svg/icons/eyeClose'
import passPowerCss from "./PassPower.module.css"

export default function PassPower({showPower,id,name}) {
    const[myValue,setMyValue]=useState("")
    const [show,setShow]=useState(true)
    const likeId=useRef()
  const getPower=()=>{
       let power=0
       let passValue=myValue.length
        if(passValue>3) power++
        if(passValue>5) power ++
        if(myValue.match(/[a-z]/)) power++
        if(myValue.match(/[A-Z]/)) power++
        if(myValue.match(/[0-9]/)) power++
        if(myValue.match(/[^a-zA-Z0-9]/)) power++
        return Math.round(power*100/6)
  }

  const powerColor=()=>{
    let color
    let text
    let power=getPower()
    if (power<16.7){
      color="darkred"
      text="Very weak"
    }
    else if(power<33.4){
      color="red"
      text="Weak"
    }
    else if(power<50){
      color="orange"
      text="Fair"
    }
    else if(power<66.7){
      color="gold"
      text="Good"
    }
    else if(power<83.26){
      color="limegreen"
      text="Strong"
    }
    else{
      color="darkgreen"
      text="Very strong"
    }

    return {color,text}
  }
  const result=powerColor()
  const power=getPower()
  return (
    <div>
      <div className='d-inline-flex'>
          <div className='border border-1 d-flex'>
            <input type={show?"password":"text"} id={id} name={name} ref={likeId} value={myValue} className= {`border-0 shadow-none h-100 ${passPowerCss.input}`} onChange={(e)=>{setMyValue(e.target.value)} }/>
            <button className= {`border-0 bg-white flex-shrink-0`} style={{height:30 ,width:30}} onClick={()=>{
              setShow(!show)
              likeId.current.focus()
            }}>{show?<EyeOpen />:<EyeClose />}</button>
          </div>
      </div>
      {showPower&&
      <div className='d-flex align-items-center gap-2 small mt-2'>
        Password Strength: 
        <div style={{backgroundColor:"#d3d5d6b7",width:200,height:12,borderRadius:6}}>
          <div style={{width:`${power}%`,height:12,background:result.color,transition:"1s",borderRadius:6}}>
          </div>
        </div>
        <span className={`${passPowerCss.font}`} style={{color:result.color}}>{result.text}</span>
      </div>}
    </div>
  )
}
