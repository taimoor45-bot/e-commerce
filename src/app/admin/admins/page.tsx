import React from 'react'
import AdminForm from './components/adminform'
import AdminList from './components/adminlist'


const page = () => {
  return (
  <div className="flex md:flex-row flex-col gap-4 justify-around p-4">
      <AdminForm  />
      <AdminList  />
    </div>
  )
}

export default page