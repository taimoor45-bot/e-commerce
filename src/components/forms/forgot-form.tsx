import React from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import Logo from '../Shared/logo'

const ForgotForm = () => {
  return (
     <>
    <div className=" w-full flex justify-center  items-center  bg-gray-300 min-h-screen p-24">
     <div className="flex flex-col gap-3">
        <div className="flex justify-center">
            <Logo/>
        </div>
        <div className="bg-white md:min-w-[430px] w-full p-10 rounded-xl">
            <h1 className="font-bold text-xl mb-10">Forgot Password</h1>
            <div className="w-[100%] flex flex-col gap-4 justify-center items-center my-2">
            <Input type="email" placeholder="Enter your Email" name="email"  className="w-full  bg-white border focus:outline-none placeholder:text-[10] placeholder:font-normal"/>
              </div> 
              <div className="">
                <Button className="text-white rounded-xl my-2 bg-blue-600 hover:bg-blue-600 w-full"  >Get Code </Button>
                </div>
               
                <hr className="my-2"/>
                 
        </div>
     </div>
     </div>
    </>
  )
}

export default ForgotForm