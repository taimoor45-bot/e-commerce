import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

const page = () => {
  return (
   <main>
    <div className="flex justify-between p-5">
      <h1>Product</h1>
      <Link href="/admin/products/form">
      <Button className='font-medium'>
        Create
      </Button>
       </Link>
    </div>
   </main>
  )
}

export default page