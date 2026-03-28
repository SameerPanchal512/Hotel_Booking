import React from 'react'
import "./propertyList.css"

const PropertyList = () => {
  return (
    <div className='pList'>
      <div className="pListItem">
        <img src="https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" className="pListImg" />
        <div className="pListTitle">
            <h1>Hotels</h1>
            <h2>233 hotels</h2>
        </div>
      </div>

      <div className="pListItem">
        <img src="https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" className="pListImg" />
        <div className="pListTitle">
            <h1>Apartment</h1>
            <h2>233 hotels</h2>
        </div>
      </div>

      <div className="pListItem">
        <img src="https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" className="pListImg" />
        <div className="pListTitle">
            <h1>Resorts</h1>
            <h2>233 hotels</h2>
        </div>
      </div>

      <div className="pListItem">
        <img src="https://images.pexels.com/photos/53610/large-home-residential-house-architecture-53610.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" className="pListImg" />
        <div className="pListTitle">
            <h1>Villas</h1>
            <h2>233 hotels</h2>
        </div>
      </div>

      <div className="pListItem">
        <img src="https://images.pexels.com/photos/19737883/pexels-photo-19737883/free-photo-of-modern-luxury-house-stand-on-slope.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" className="pListImg" />
        <div className="pListTitle">
            <h1>Cabins</h1>
            <h2>233 hotels</h2>
        </div>
      </div>

    </div>
  )
}

export default PropertyList
