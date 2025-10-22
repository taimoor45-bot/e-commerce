import Image from 'next/image'
import React from 'react'

const Logo = () => {
  return (
    <>
     <div className="">
        <Image src={'/logo.png'} alt={''} width={250} height={48}/>
     </div>
    </>
  )
}

export default Logo