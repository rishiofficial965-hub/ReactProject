import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import React from 'react'

const Page1Bottom = () => {

  useGSAP(()=>{
    gsap.to("#img img",{
      rotate:360,
      duration:4,
      repeat:-1,
      ease:"linear"
    })
    
  })
  return (
    <div className='absolute left-0 bottom-0 w-full p-24 flex items-end justify-between'>
        <div className='ml-4'>
              <h2 className='text-3xl font-[anzo2]'>
                BRAND DESIGN | WEBSITE DESIGN 
              </h2>
              <h3 className='text-xl font-[anzo3] pl-1 text-gray-400'>
                BESPOKE FREELANCE
              </h3>
        </div>
        <div id="img" >
            <img  className='rounded-full mb-4 h-[60px]' src="https://static.wixstatic.com/media/f1c650_ed71078001ef401889b71537cca76dc4~mv2.png/v1/fill/w_44,h_44,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/cssda-wotd-white.png" alt="" />
            <img  className='rounded-full h-[60px]' src="https://static.wixstatic.com/media/f1c650_64de2af00f41462e8aecc3d04537f9b4~mv2.png/v1/fill/w_44,h_44,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/EN_legend_large.png" alt="" />
        </div>
    </div>
  )
}

export default Page1Bottom