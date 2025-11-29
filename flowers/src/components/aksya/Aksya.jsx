import React from 'react'
import './aksya.css'
import image1 from '../../assets/image1.png'

function Aksya() {
  return (
    <div className='conteiner'>
      <div className="aksya-text">
        <h1>
          АКЦИОННЫЕ <br />
          ПРЕДЛОЖЕНИЯ
          
        </h1>
        <p>
          При заказе свадебного  предоставляется скидка на <br />
           букет невесты и бутоньерку в размере 30%
        </p>
        <button> заказать оформление</button>
      </div>
      <div className="image-aksya">
        <img src={image1} alt="" />
        <div className="border"></div>
      </div>
      
      
    </div>
  )
}

export default Aksya
