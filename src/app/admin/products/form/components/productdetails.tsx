"use client";
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React from 'react'
import { useCategories } from '../../../../../../lib/Fiestore/categories/read'
import { Select, SelectContent,SelectItem,SelectTrigger, SelectValue } from '@/components/ui/select'
import { SelectGroup } from '@radix-ui/react-select';
import { useBrands } from '../../../../../../lib/Fiestore/brands/read';
const ProductDetails = () => {
   const  {categoriesData}=useCategories();
   const {brandData}=useBrands();
  return (
     
   <>
  <main className='bg-white rounded-xl'>
    <div className="px-3 py-5">
        <h4 className='font-semibold px-4'>Basic Details</h4>
        <div className=" flex flex-col gap-1 px-4 py-2">
        <Label className=''>Product Name*</Label>
        <Input placeholder='Enter Title' className='w-full '/>
        </div>
        <div className="flex flex-col gap-1 px-4 py-2">
        <Label>Short Description*</Label>
        <Input placeholder='Enter Short Description' className='w-full '/>
        </div>
        <div className="flex flex-col gap-1 px-4 py-2 ">
          <Label>Brand*</Label>
              <Select>
             <SelectTrigger className="w-full ">
        <  SelectValue placeholder="Select a Category"    />
      </SelectTrigger>
      <SelectContent>
           <SelectGroup>
          {categoriesData?.map((Element,index)=> (
             <SelectItem value={Element.name} key={index}>{Element.name}</SelectItem> 
          ))}
          </SelectGroup>
      </SelectContent>
    </Select>

     {/* <Select>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
         
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="blueberry">Blueberry</SelectItem>
          <SelectItem value="grapes">Grapes</SelectItem>
          <SelectItem value="pineapple">Pineapple</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select> */}
        </div>
        <div className="flex flex-col gap-1 px-4 py-2 ">
          <Label>Category*</Label>
        <Select>
             <SelectTrigger className="w-full">
        <  SelectValue placeholder="Select a Brand" className='font-bold text-black'  />
      </SelectTrigger>
      <SelectContent>
           <SelectGroup>
          {brandData?.map((Element,index)=> (
             <SelectItem value={Element.name} key={index} className='italic'>{Element.name} </SelectItem> 
          ))}
          </SelectGroup>
      </SelectContent>
    </Select>
        </div>
        <div className="flex flex-col gap-1 px-4 py-2">
        <Label>Stock*</Label>
        <Input placeholder='Enter Stock' className='w-full  '  />
        </div>
          <div className="flex flex-col gap-1 px-4 py-2">
        <Label>Discount Price*</Label>
        <Input placeholder='Enter Stock' className='w-full '/>
        </div>
         <div className="flex flex-col gap-1 px-4 py-2">
        <Label>Sale Price*</Label>
        <Input placeholder='Enter Stock' className='w-full '/>
        </div>
    </div>
  </main>
   </>
  )
}

export default ProductDetails


