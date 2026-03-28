import React from 'react'
import "./searchIteam.css"

const SearchItem = () => {
  return (
    <div className='searchItem'>
        <img src="https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" className="siImg" />

        <div className="siDesc">
            <h1 className="siTitle">Tower Street Apratment</h1>
            <span className="siDistance">500m from center</span>
            <span className="siTaxiOp">Free Airport Taxi</span>
            <span className="siSubtitle">Studio Apartment With Air Conditioning</span>
            <span className="siFeature">Entire Studio. 1 bathroom . 21m2 full bed</span>
            <span className="siCancleOP">Free Cancellation</span>
            <span className="siCancleOpSubtitle">You can cancle later,so lock in this great price today.</span>
        </div>

        <div className="siDetails">
            <div className="siRating">
                <span>Exelent</span>
                <button>8.9</button>
            </div>

            <div className="siDetailsText">
                <span className="siPrice">$123</span>
                <span className="siTextOp">Include Texes and fees</span>
                <button className='siCheckButton'>See Avaibility</button>
            </div>
        </div>
    </div>
  )
}

export default SearchItem
