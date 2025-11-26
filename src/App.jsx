import React from 'react'
import { useState,useEffect } from 'react'




// import Acc from '../components/accordian'
// import Color_generator from '../components/color_generator'
// import Star_ratings from '../components/star_ratings'
// import Img_slider from '../components/image_slider'
// import Load_more_button from '../components/load_more_button'
// import Tree from '../components/treeUI/treeUI'
// import Menus from '../components/treeUI/data'
// import QR from '../components/qr_code_generator'
// import Theme_switch from '../components/theme_switch/theme_switch'
import Scroller from '../components/scroller'


const App = () => {
  return (
    <div >
      {/* <Acc/> */}
      {/* <Color_generator/> */}
      {/* <Img_slider/> */}
      {/* <Star_ratings/> */}
      {/* <Load_more_button/> */}
      {/* <Tree menus = {Menus} /> */}
      {/* <QR/> */}
      {/* <Theme_switch/> */}
      <Scroller url={"https://dummyjson.com/products?limit=100"}/>
    </div>
  )
}

export default App
