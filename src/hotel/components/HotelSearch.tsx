import React, { useState } from 'react'

type Guest = 'adult' | "children";

type GuestDropdownProps = { 
    guestType: Guest, 
    count: number,
    onIncrease: ()=> void,
    onDecrease: ()=> void,
}
function GuestDropdown( {guestType, count, onIncrease, onDecrease}: GuestDropdownProps){
 return ( <div className='flex gap-1  border-1'>
    <button onClick= {onIncrease}>+</button>
    <p>{`${guestType} ${count}`}</p>
    <button onClick= {onDecrease}>-</button>
 </div>)
}

function GuestsSelector() {
    const [isOpen, setisOpen] = useState(false)
    const [adultCount, setAdultCount ] = useState(1);
    const [childrenCount, setChildrenCount ] = useState(0); 

    const updateAdultCount = ( type: "increase"| "decrease") => {
        if(type === 'increase'){
            setAdultCount(prev => prev +1)
        }
        else{
            setAdultCount(prev => prev -1);
        }
    }
    const updateChildrenCount = ( type: "increase"| "decrease") => {
        if(type === 'increase'){
            setChildrenCount(prev => prev +1)
        }
        else{
            setChildrenCount(prev => prev -1);
        }
    }
    
    return (
    <div onClick={()=> setisOpen(true)}>
        <p>Guests</p>
        {isOpen && <>
        <GuestDropdown guestType='adult' count = {adultCount} onIncrease={()=> updateAdultCount("increase") } onDecrease={()=> updateAdultCount("decrease")}/>
        <GuestDropdown guestType='children' count = {childrenCount} onIncrease={()=> updateChildrenCount("increase") } onDecrease={()=> updateChildrenCount("decrease")}/>
        </>
        }

        </div>
  )
}


export default function HotelSearch() {
  return (
    <div className='width-full height-8 border-amber-100'>
        <input type="text" name="" id="" />
        <GuestsSelector/>
    </div>
  )
}
