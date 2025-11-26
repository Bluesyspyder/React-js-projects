import React, { useState } from 'react'
import QR from 'react-qr-code'


function qr_code_generator() {

  const [qr,setQr] = useState('');
  const [input,setInput] = useState('');

  function QRcode()
  {
    setQr(input);
  }


  return (
    <div className='flex flex-col justify-center items-center p-10 gap-20 text-4xl bg-slate-800 h-screen w-screen'>
      <p className='font-extrabold text-6xl text-white'>QR code generator</p>
      <div className=''>
        <input className='border-4 mr-3 bg-white p-1.5 placeholder:font-bold' type="text" name='qr-code' placeholder='Enter the QR value here' onChange={(e) => {setInput(e.target.value)}}/>
        <button className='border-4 text-white font-medium p-1 bg-black' onClick={() => QRcode()}>Generate</button>
      </div>
      <div className='border-5 border-gray-500'>
        <QR id='' value={qr}/>
      </div>
    </div>
  )
}

export default qr_code_generator