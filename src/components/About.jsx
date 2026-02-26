import React from 'react'
import "./about.css"
import { RiArrowRightUpLine } from '@remixicon/react'

const About = () => {
  return (
    <>
     <div className="about">
        <div className="top">
            <h2>
                Ochi is a strategic presentation agency for forward-thinking businesses that need to <span>raise funds</span>, <span>sell prod­ucts</span>, <span>ex­plain com­plex ideas</span>, and <span>hire great peo­ple</span>.
            </h2>
        </div>
        <div className="line"></div>
        <div className="work">
            <div className="left">
                <p className='para'>What you can expect:</p>
            </div>
            <div className="center">
               <p className='para' style={{marginBottom:"4vw"}}>We partner with the companies and startups who make the world go round — they drive the net-zero economy, revolutionize crypto treasury management, build photonic chips, and open Michelin-starred restaurants.</p>
               <p className='para'>We believe the mix of strategy and design (with a bit of coffee) is what makes your message clear, convincing, and captivating.</p>

            </div>
            <div className="last">
               <p className='para'>
                <span>S: </span>
                <br/>
                <div className="link">
                    <a href="">Instagram</a> <br />
                    <a href="">Behance</a>  <br />
                    <a href="">Facebook</a> <br />
                    <a href="">Linkedin</a> <br />
                </div>
               </p>
            </div>
        </div>
        <div className="line" style={{marginTop:"7vw"}}></div>
        <div className="bottom">
            <div className="write">
                <h1>Our approach:</h1>
                <button>Read more
                    <div className='circle'>
                    </div>
                </button>
            </div>
            <div className="img">

            </div>
        </div>
     </div>
    </>
  )
}

export default About