import { X, Minus, Square } from "lucide-react"
import type { Dispatch, SetStateAction } from "react"
type props ={
  open : ()=>void
  fullscreen :Dispatch<SetStateAction<boolean>>
}
function MenuBtn({open,fullscreen}:props) {
  return (
    <div className="w-full    py-1 flex items-center px-3 gap-2 rounded-t-md">

  
      <div 
      onClick={open}
      className="group w-3 h-3 rounded-full bg-red-500 flex items-center justify-center cursor-pointer ">
        <X className="w-2 h-2  text-red-800  opacity-0 group-hover:opacity-100  " />
      </div>

      <div
      onClick={()=> fullscreen(false)} 
      className="group w-3 h-3 rounded-full bg-yellow-400 flex items-center justify-center cursor-pointer">
        <Minus className="w-2 h-2 text-amber-600 font-semibold opacity-0 group-hover:opacity-100  " />
      </div>

      <div
       onClick={()=>fullscreen(true)}
       className="group w-3 h-3 rounded-full bg-green-500 flex items-center justify-center cursor-pointer">
        <Square className="w-2 h-2 text-green-800 font-semibold opacity-0  group-hover:opacity-100 " />
      </div>

    </div>
  )
}

export default MenuBtn