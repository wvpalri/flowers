import React from 'react'
import './postavchik.css'
import postt from '../../assets/postavshik.png'

function Postavchik() {
  return (
    <div className='post'>
      <div className="text-post">
        <h1>НАШИ ПОСТАВЩИКИ</h1>
      </div>
      <div className="foofo">
        <img src={postt} alt="" />
      </div>
    </div>
  )
}

export default Postavchik
