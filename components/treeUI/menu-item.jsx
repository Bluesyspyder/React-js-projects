import React, { useState } from "react";
import MenuList from "./menu-list";
import {FaMinus,FaPlus} from 'react-icons/fa'


function MenuItem({ item }) {
  const [open, setOpen] = useState(false);

  function toggleChild() {
    setOpen(!open);
  }

  return (
    <li className="pl-1">
      <div className="flex gap-5 items-center">
        <p>{item.label}</p>

        {item.children && item.children.length > 0 && (
          <span onClick={toggleChild} className="cursor-pointer font-bold text-xl">
            {open ? <FaMinus color='#fff' size={15}/> : <FaPlus color='#fff' size={15}/>}
          </span>
        )}
      </div>

      {open && item.children && item.children.length > 0 && (
        <MenuList list={item.children} />
      )}
    </li>
  );
}

export default MenuItem;
