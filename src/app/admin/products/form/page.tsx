
import React from 'react'
import ProductDetails from './components/productdetails'
import Description from './components/Description'
import { Button } from '@/components/ui/button'


const Page = () => {
    // const [data, setData] = useState<null>(null);
  
  return (
    <>
    <main className='p-5'>
      
    <div className="">
      <div className="flex justify-between ">
        <h1 className='font-semibold px-4 py-2'>Create new Products</h1> 
        <Button className='bg-indigo-100 hover:bg-indigo-50  text-black'>Create</Button>
        </div>
    <div className="flex flex-col md:flex-row gap-5">
        <div className="flex-1">
          <ProductDetails/>
        </div>
         <div className="flex-1">
        <Description/>
        </div>
    </div>
    </div>
    </main>
    </>
  )
}

export default Page