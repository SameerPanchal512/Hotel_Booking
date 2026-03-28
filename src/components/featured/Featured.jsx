import React from 'react'
import "./featured.css"

const Featured = () => {
  return (
    <div className='featured'>
      <div className="featuredItem">
        <img src="https://images.pexels.com/photos/1525612/pexels-photo-1525612.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" className="featuredImg" />
        <div className="featuredTitle">
            <h1>Dublin</h1>
            <h2>123 properties</h2>
        </div>
      </div>

      <div className="featuredItem">
      <img src="https://images.pexels.com/photos/1525612/pexels-photo-1525612.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" className="featuredImg" />
        <div className="featuredTitle">
            <h1>Austin</h1>
            <h2>123 properties</h2>
        </div>
      </div>

      <div className="featuredItem">
      <img src="https://images.pexels.com/photos/1525612/pexels-photo-1525612.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" className="featuredImg" />
        <div className="featuredTitle">
            <h1>Reno</h1>
            <h2>123 properties</h2>
        </div>
      </div>
    </div>
  )
}

export default Featured
