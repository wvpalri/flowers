import React from 'react'
import './katalog.css'
import foto1 from "../../assets/foto1.jpg"
import foto2 from "../../assets/foto2.jpg"
import foto3 from "../../assets/foto3.jpg"
import foto4 from "../../assets/foto4.jpg"
import foto5 from "../../assets/foto5.jpg"
import foto6 from "../../assets/foto6.jpg"
import foto7 from "../../assets/foto7.jpg"


const services =[

  {
    id:"01",
    title:"букет невесты и свадебное оформление",
    img:foto1,
  },
  {
    id:"02",
    title:"букеты на торжества",
    img:foto2,
  },
  {
    id:"03",
    title:"композиции",
    img:foto3,
  },
  {
    id:"04",
    title:"оформление мероприятий",
    img:foto4
  },
  {
    id:"05",
    title:"доставка цветов",
    img:foto5,
  },
  {
    id:"06",
    title:"фотосессии в нашей оранжерее",
    img:foto6
  },
  {
    id:"07",
    title:"курсы по флористике",
    img:foto7,
  },
];

function Katalog() {
  return (
    <div className="catalog-conteiner">
      <h2 className="catalog-title">КАТАЛОГ УСЛУГ</h2>

      <div className="catalog-grid">
        {services.map((item) => (
          <div className="services-card" key={item.id}>
            
            <img src={item.img} alt={item.title} className='service-image' />

            <span className='service-number'>{item.id}</span>

            <div className="service-text">
              <p>{item.title}</p>
              <span className='service-link'>СМОТРЕТЬ РАБОТЫ</span>
            </div>
            
          </div>
        ))}
      </div>
    </div>
  )
}

export default Katalog
