import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
      <div className='font-[font2] flex items-center justify-center gap-2'>
        <p className='absolute lg:right-5 right-2 text-sm lg:text-sm lg:leading-[3.5vh] font-[font2] bottom-[9vh] lg:max-w-sm w-[64vw] lg:w-[22vw] lg:bottom-24 leading-tight'> 
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.</p>
      <div className='sm:max-w-sm border-3 hover:border-[#D3FD50] hover:text-[#D3FD50] flex items-center lg:px-10 px-3 lg:py-[0.3vw] py-[0.2vh] border-white rounded-full uppercase'>
        <Link to={'/projects'} className='text-[5.5vw]  leading-none'>Projets</Link>
      </div>
      <div className='sm:max-w-sm border-3 flex hover:border-[#D3FD50] hover:text-[#D3FD50] items-center lg:px-10 px-3 lg:py-[0.3vw] py-[0.2vh] border-white rounded-full uppercase'>
        <Link to={'/agence'} className='text-[5.5vw]  leading-none'>Agence</Link>
      </div>
    </div>
  )
}

export default HomeBottomText
