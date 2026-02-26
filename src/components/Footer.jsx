import React from 'react'
import "./footer.css"
const Footer = () => {
  return (
    <>
      <div className="foot">
        <div className="block">
            <div className="ochi">
                <h1>ochi</h1>
                <div className='date'>2019-2022</div>
            </div>
            <div className="clutch">
                <img src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg" alt="" />
                <button>Rating 5.0 on clutch</button>
            </div>
            <div className="bootcamp">
                <img src="https://ochi.design/wp-content/uploads/2022/04/logo003.png" alt="" />
                <button>Businees bootcamp alumni</button>
            </div>
        </div>
      </div>
    </>
  )
}

export default Footer
