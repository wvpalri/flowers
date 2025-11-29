import React from 'react'
import './card.css'
import uzorys from '../../assets/uzory1.png'
import uzoryc from '../../assets/uzory2.png'
import uzory from '../../assets/uzury.png'


function Card() {
  const cards = [
    {
      number: "328572915",
      amount: "3 000",
      text: "Порадуйте своих близких подарочной картой на 3 000 рублей"
    },
    {
      number: "368236061",
      amount: "10 000",
      text: "Порадуйте своих близких подарочной картой на 10 000 рублей",
      large: true
    },
    {
      number: "374678982",
      amount: "6 000",
      text: "Порадуйте своих близких подарочной картой на 6 000 рублей"
    }
  ];


return (
    <div className="section5">
      <h2 className="cards-title">ПОДАРОЧНЫЕ КАРТЫ</h2>

      <div className="cards-container">
        {cards.map((c, i) => (
          <div
            className={`gift-card-block ${c.large ? "large" : ""}`}
            key={i}
          >
            <div className="card-top">
              <div className="card-design">
                <div className="card-corner tl"> <img src={uzoryc} alt="" /></div>
                <div className="card-corner tr"></div>
                <div className="card-corner bl"></div>
                <div className="card-corner br"> <img src={uzorys} alt="" /></div>
                <div className="card-number">{c.number}</div>
                <div className="card-title">
                  <span>ВЕСНА ВСЕГДА</span>
                </div>
                <div className="card-amount">{c.amount}</div>
              </div>
            </div>

            <p className="card-text">{c.text}</p>

            <div className="decor-line"> <img src={uzory} alt="" /></div>

            <button className="card-btn">ПОЛУЧИТЬ</button>
          </div>
        ))}
      </div>
    </div>
  );
}



export default Card

