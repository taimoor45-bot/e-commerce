import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'
import React from 'react'

interface HeaderProps {
  tooglebar: () => void,
  sidebaropen?: boolean
}

const Header:React.FC<HeaderProps> = ({tooglebar,sidebaropen}) => {
  return (
    <>
    <div className="flex items-center gap-3 px-4 py-5 border-b bg-white ">
        <div className=" bg-white flex items-center md:hidden">
            <Button className='bg-transparent' onClick={tooglebar} >
              {sidebaropen? (<X  className='bg-white text-black'  />  )
              : (  <Menu className='bg-white text-black  ' />)
}
            </Button>
              
        </div>
    <h1 className='text-black text-xl font-semibold '>Dashboard</h1>
    </div>
    </>
  )
}

export default Header