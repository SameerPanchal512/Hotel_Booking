import React, { useState } from 'react'
import "./hotel.css"
import Header from '../../components/header/Header'
import Navbar from '../../components/navbar/Navbar'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faAnchorCircleXmark, faCircleArrowLeft, faCircleArrowRight, faCircleXmark, faLocationDot } from '@fortawesome/free-solid-svg-icons'
import MailList from '../../components/mailList/MailList'
import Footer from '../../components/footer/Footer'


const Hotel = () => {

  const[sildeNumber ,setSlideNumber] = useState(0);
  const [open,setOpen] = useState(false);

  const handleOpen=(i)=>{
    setSlideNumber(i);
    setOpen(true)
  };

  const handleMove=(direction)=>{
    let newSlideNumber;

    if(direction === "l"){
      newSlideNumber = sildeNumber === 0 ? 5 : sildeNumber - 1
    }
    else{
      newSlideNumber = sildeNumber === 5 ? 0 : sildeNumber + 1
    }

    setSlideNumber(newSlideNumber);
  }

  


  const photos=[
    {
      src:"https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600"
    },

    {
      src:"https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=600"
    },

    {
      src:"https://images.pexels.com/photos/1579253/pexels-photo-1579253.jpeg?auto=compress&cs=tinysrgb&w=600"
    },

    {
      src:"https://images.pexels.com/photos/262047/pexels-photo-262047.jpeg?auto=compress&cs=tinysrgb&w=600"
    },

    {
      src:"https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=600"
    },

    {
      src:"https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=600"
    },
  ]

  return (
    <div>
      <Navbar />
      <Header type="list"/>

      <div className="hotelContainer">
        { open &&<div className="slider">
            <FontAwesomeIcon icon={faCircleXmark} className='close' onClick={()=>setOpen(false)}/>
            <FontAwesomeIcon icon={faCircleArrowLeft} className='arrow' onClick={()=>handleMove("l")}/>
            <div className="sliderWrapper">
              <img src={photos[sildeNumber].src} alt="" className="sliderImg" />
            </div>
            <FontAwesomeIcon icon={faCircleArrowRight} className='arrow' onClick={()=>handleMove("r")}/>
        </div>}
        <div className="hotelWrapper">
          <button className="bookNow">Reserve or Book now!</button>
          <h1 className="hotelTitle">Grand Hotel</h1>
          <div className="hotelAddress">
            <FontAwesomeIcon icon={faLocationDot} />
            <span>Elton st 123 New york</span>
          </div>
          <span className="hotelDistance">
            Exellent Location - 500m from center
          </span>

          <span className="hotelPriceHighlight">
            Book a stay over $114 at this property and get a free airport taxi
          </span>

          <div className="hotalImages">
            {photos.map((photo,i)=>(
              <div className="hotelImageWrapper">
                <img onClick={()=>handleOpen(i)} src={photo.src} alt="" className="hotelImg" />
              </div>
            ))}
          </div>

          <div className="hotelDetails">
            <div className="hotelDetailsTexts">
              <h1 className="hotelTitle">Stay in heart of krakow</h1>
              <p className="hotelDesc">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel qui quaerat doloribus? Fuga libero nobis quod quaerat error, sequi aliquam nostrum expedita. Beatae distinctio enim cumque. Tempore, soluta. A, esse eius. Sint, tenetur. Doloribus illum magnam doloremque porro assumenda non, facere tempore minus quam neque, ab laboriosam deserunt. Velit at temporibus a odio sit laborum, dolorem quasi distinctio veritatis, mollitia nemo assumenda neque quos quaerat aut provident laudantium quae eaque officiis, error doloribus fuga. Totam id dolorem aliquid nemo soluta eligendi labore placeat eaque tenetur accusantium at, quam expedita porro quibusdam! Architecto, consectetur accusantium velit iusto veniam maiores! Quae, ullam? 
              </p>
            </div>

            <div className="hotelDetailsPrice">
              <h1>Perfect for 9 night stay</h1>
              <span>Located in the real heart of krakow,this property has an exellent location score of 9.8</span>
              <h2><b>$900</b>(9 night)</h2>
              <button>Reserve or Book now</button>
            </div>
          </div>
        </div>

        <MailList />
        <Footer/>
      </div>
    </div>
  )
}

export default Hotel
