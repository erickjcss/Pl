import React from 'react'
import '../assets/styles/App.scss'
const H = () => {
  const ja=(b)=>{
    const a=5*2;
    return a;
  }
    const HH='ho';
    const isTrue=false;
  return (
    <div className='h'>
        <h1>{HH}</h1>
        {isTrue?<h4>Verdad</h4>:<h5>Falso</h5>}
        {isTrue&& <h4>T</h4>
     }
    </div>
  )
}

export default H
