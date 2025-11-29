import React from 'react'
import './korobka.css'
import korz from '../../assets/korzina.png'
import mini1 from '../../assets/mini1.png'
import mini2 from '../../assets/mini6.png'
import mini3 from '../../assets/mini3.png'
import mini4 from '../../assets/mini4.png'
import lini from '../../assets/lini.png'

function Korobka() {
  return (
     <div>
               <div className="card2">
                   <div className="cardpart">
                       <div className="minis2">
                           <img src={korz} alt="" />
                       </div>
                       <div className="pustoy1"></div>
                       <div className="minil">
                           <h1 className="akis">  композиции и <br />
                               шляпные коробки </h1>
                           <img src={lini} alt="" className="linil" />
                           <p className="piri"> Композиции могут собираться в любой таре: корзинке, шляпной коробке, вазочке
                               <br /> или декоративных ящиках. Их нет необходимости ставить в вазу, как букеты,<br />
                               потому что цветы питаются при помощи специальной флористической губки
                               под названием оазис. <br />
                               Композиции очень удобные для подарка, или оформления мероприятия.</p>
                           <button className="btn-Cards"> заказать </button>
                           <div className="galereya">
                               <img src={mini1} alt="" />
                               <img src={mini2} alt="" />
                               <img src={mini3} alt="" />
                               <img src={mini4} alt="" />
                           </div>
                       </div>
                   </div>
   
               </div>
           </div>
  )
}

export default Korobka
