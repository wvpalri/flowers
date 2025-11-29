import React from 'react'
import './header.css'
import vesna from '../../assets/весна всегда.svg'
import insta from '../../assets/instav.png'
import myshka from '../../assets/mishka.png'

function Header() {
  return (
    <div className='header'>
        <div className="header-menu">
            <div className="photo-vesna">
                <img src={vesna} alt="" />
            </div>
            <a href="">УСЛУГИ</a>
             <a href="">АКЦИИ</a>
              <a href="">КОМПОЗИЦИИ</a>
               <a href="">ПОДАРОЧНЫЕ КАРТЫ</a>
                <a href="">НАШИ ПАРТНЁРЫ</a>
                <div className="header-namber">
                    <p>+7 (916) 392 17 77</p>
                </div>
      </div>
       <div className="header-text">
                    <p>
                       ФЛОРИСТИКА <br />
                        С ДУШОЙ
                    </p>
                </div>
      <div className="mini-blok">
        <button> смотреть работы</button>
      </div>
     
     <div className="insta">
        <img src={insta} alt="" />
        <h6> смотреть каталог </h6>
        
        </div> 
        <div className="mishka">
            <img src={myshka} alt="" />
        </div>
    </div>
  )
}

export default Header
