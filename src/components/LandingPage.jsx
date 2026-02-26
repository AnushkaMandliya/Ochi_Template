import React from 'react'
import './LandingPage.css'
import { RiArrowRightUpLine } from '@remixicon/react'

const LandingPage = () => {
  return (
    <div className="middle">
       <div className="title">
        <div className="heading">
          <h1>WE Create </h1>
        </div>
        <div className="heading" style={{display:"flex", alignItems:"center", gap:"5px"}}>
          <div className="image"></div>
          <h1 > Eye-opening </h1>
        </div>
        <div className="heading">
          <h1  style={{lineHeight:"6vw"}}>Presentations </h1>
        </div>
       </div>

       <div className="line"></div>
       <div className="footer">
         {["For public and private companies", "From the first pitch to IPO"].map((value,index)=>
          <p className='para' key={index}>{value}</p>
         )}
         <div className="sub-foot">
          <button>Start the project</button>
          <i><RiArrowRightUpLine /></i>
         </div>
       </div>
       
    </div>
  )
}

export default LandingPage
