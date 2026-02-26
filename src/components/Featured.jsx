import React from 'react'
import "./feature.css"
const Featured = () => {
  return (
   <>
      <div className="featured">
        <div className="project">
          <h1>Featured project</h1>
        </div>
        <div className="line"></div>
        <div className="desc">
          <div className="cards">
            <div className="card-container">
                <h1 className='heading'>Fyde</h1>
                <div className="card">
                    <img src="https://ochi.design/wp-content/uploads/2025/02/Fyde_Front-1-1326x1101.png" alt="" />
                </div>
                <div className="button">
                  <button>Audit</button>
                  <button>Copywritting</button>
                  <button>Sales Deck</button>
                  <button>Sildes design</button>
                </div>
            </div>

            <div className="card-container">
                <h1 className='heading-right'>Vise</h1>
                <div className="card">
                  <img src="https://ochi.design/wp-content/uploads/2025/02/Vise_Front-1-1326x1101.png" alt="" />
                </div>
                <div className="button">
                  <button>Agency</button>
                  <button>Company presentation</button>
                </div>
            </div>

          </div>
          
        </div>
        <div className="view">
          <button>view all case studies
            <div className='circle'></div>
          </button>
        </div>
       
      </div>
      
   </>
  )
}

export default Featured
