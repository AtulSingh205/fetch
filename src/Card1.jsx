import React from 'react'

const Card1 = ({cdata}) => {
  return (
    <div className="bg-[#d8f3dc] h-screen w-screen flex justify-center items-center  p-6">
  <div className="h-[80vh] w-[95vw] bg-[#95d5b2] flex flex-wrap justify-center items-center gap-6 p-4 rounded-2xl shadow-lg overflow-y-auto">

    {cdata.map((item) => (
      <div 
        key={item.id} 
        className="h-72 w-64 bg-white p-4 rounded-2xl shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300 flex flex-col items-center"
      >
        <img 
          src={item.image} 
          className="h-32 w-32 object-contain mb-4"
        />
        <h1 className="text-lg font-semibold text-gray-800 mb-2 text-center line-clamp-2">
          {item.brand}
        </h1>
        <h1 className="text-xl font-bold text-green-700">
          {item.price}
        </h1>
      </div>
    ))}

  </div>
</div>

  )
}

export default Card1
