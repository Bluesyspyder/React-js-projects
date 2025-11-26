import React from "react";
import MenuItem from "./menu-item";

function Tree({ menus = [] }) {
  return (
    <div className="bg-slate-900 h-screen w-35 p-2 text-white">
      <ul className="">
      {menus.length > 0 &&
        menus.map((listItem, index) => (
            <MenuItem key={index} item={listItem}/>
        ))}
    </ul>
    </div>
  );
}

export default Tree
