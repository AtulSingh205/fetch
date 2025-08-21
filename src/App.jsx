import React, { useEffect, useState } from 'react'
import Card1 from './Card1';

const App = () => {
  const [fdata, setdata] = useState([])

  async function fetchdata() {
    let store = await fetch("https://fakestoreapiserver.reactbd.org/api/products/")
    let sdata = await store.json();
    console.log(sdata)
    setdata(sdata.data)
  }

  useEffect(() => { fetchdata() }, [])


  return (
    <div>
      <Card1 cdata={fdata} ></Card1>
    </div>
  )
}

export default App
