import { useState } from "react";
import data from "../src/component/data.js";

const Acc = () => {
  const [selected, setSelected] = useState(null);
  const [enable, setEnable] = useState(false);
  const [multienable, setMultienable] = useState([]);

  function handlesingleselection(ID) {
    setSelected(ID);
    console.log("Single:", ID);
  }

  function handlemultiselect(ID) {
    let cpymultiple = [...multienable];
    const find = cpymultiple.indexOf(ID);

    if (find === -1) cpymultiple.push(ID);
    else cpymultiple.splice(find, 1);

    setMultienable(cpymultiple);
    console.log("Multi:", cpymultiple);
  }

  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-white text-center">
      {/* Toggle Button */}
      <button
        onClick={() => setEnable(!enable)}
        className="bg-gray-600 border-4 border-black text-white mb-8 px-6 py-2 rounded shadow-md hover:bg-gray-700 transition"
      >
        {enable ? "Disable Multiselect" : "Enable Multiselect"}
      </button>

      {/* Accordion Container */}
      <div className="w-full max-w-md space-y-6">
        {data && data.length > 0 ? (
          data.map((dataItem, index) => (
            <div
              key={index}
              className="cursor-pointer border-4 border-black bg-[#813925] text-white rounded-lg p-4 shadow-lg transition-transform hover:scale-[1.02]"
            >
              <div
                onClick={
                  enable
                    ? () => handlemultiselect(dataItem.id)
                    : () => handlesingleselection(dataItem.id)
                }
                className="flex justify-between items-center"
              >
                <h3 className="font-semibold text-lg">{dataItem.question}</h3>
                <span className="text-2xl font-bold">+</span>
              </div>

              {/* Conditional Answer */}
              {enable
                ? multienable.includes(dataItem.id) && (
                    <div className="mt-3 text-left text-sm leading-relaxed">
                      {dataItem.answer}
                    </div>
                  )
                : selected === dataItem.id && (
                    <div className="mt-3 text-left text-sm leading-relaxed">
                      {dataItem.answer}
                    </div>
                  )}
            </div>
          ))
        ) : (
          <div className="text-gray-600">No data found!</div>
        )}
      </div>
    </div>
  );
};

export default Acc;
