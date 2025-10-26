import React from 'react'
import BrandsForm from './components/brandform'
import BrandList from './components/brandlist'

const page = () => {
  return (
  <div className="flex md:flex-row flex-col gap-4 justify-around p-4">
      <BrandsForm  />
      <BrandList  />
    </div>
  )
}

export default page