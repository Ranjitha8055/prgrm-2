import React from 'react'


const Use=(pro)=> {
  return (
    <div className='text-2xl h-[30vh] shadow-2xl rounded-2xl  w-[500px] flex flex-col cursor-pointer items-center gap-4 mt-4 hover:-translate-y-1 hover:scale-110 hover:bg-pink-300 '>
        <div className='border'><stong> {pro.name}</stong></div>
        <div>PRESIDENT: {pro.president}</div>
        <div>NATIONAL-FOOD: {pro.national_food}</div>
        <div>PHONE_CODE: {pro.phone_code}</div>
        <div>SYMBOL: {pro.symbol}</div>
    </div>
  )
}

export default Use 