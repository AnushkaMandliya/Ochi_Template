import React, { useEffect, useState } from 'react'
import "./eyes.css"

const Eyes = () => {

  const [rotate, setRotate] = useState(0);

  useEffect(()=>{
    window.addEventListener("mousemove",(e)=>{
        let mouseX = e.clientX;
        let mouseY = e.clientY;

        let deltaX = mouseX - window.innerWidth/2;
        let deltaY = mouseY - window.innerHeight/2;

        var angle = Math.atan2(deltaY, deltaX)* (180/Math.PI);    //converting radian in deg for angle

        setRotate(angle - 180);   //for inverting -180

    })
  })
  return (
   <>
     <div className="diagram">
        <div className="background">
            <div className="picture">
                <img src="https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-1440x921.jpg" alt="" />
            </div>
            <div className="eyeball">
                <div className="whiteEye">
                    <div className="blackEye">
                        <div className="path" style={{transform:`translate(-50%, -50%) rotate(${rotate}deg)`}}>
                            <div className="pupil">

                            </div>
                            
                        </div>
                    </div>
                </div>

                <div className="whiteEye">
                    <div className="blackEye">
                         <div className="path" style={{transform:`translate(-50%, -50%)  rotate(${rotate}deg)`}}>
                            <div className="pupil">
                                
                            </div>
                           
                        </div>
                    </div>
                </div>
            </div>
        </div>
     </div>
   </>
  )
}

export default Eyes


