import React from 'react'
import './footer.css'
import insta from '../../assets/inst.svg';
import vk from '../../assets/vk.svg';
import whats from '../../assets/whatsapp.svg';
import fb from '../../assets/fb.svg';

function Footer() {
  return (
    <div className='footer'>
        <div className="footer-menu">
            <a href="">Cвадебная флористика</a>
            <a href="">Букеты на любые мероприятия</a>
            <a href="">Букеты невесты</a>
            <a href="">Композиции</a>
            <a href="">Оформление мероприятий</a>
        </div>
        <div className="fotoo">
            <img src={insta} alt="" />
            <img src={fb} alt="" />
            <img src={whats} alt="" />
            <img src={vk} alt="" />
        </div>
      
    </div>
  )
}

export default Footer
