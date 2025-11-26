import { useEffect, useState } from 'react';

function ColorGenerator() {
  const [colorType, setColorType] = useState('hex');
  const [color, setColor] = useState('#000000');

  function random(max) {
    return Math.floor(Math.random() * max);
  }

  function generateHex() {
    setColorType('hex');
    const hexDigits = [1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F'];
    let hex = '#';
    for (let i = 0; i < 6; i++) {
      hex += hexDigits[random(hexDigits.length)];
    }
    setColor(hex);
  }

  function generateRgb() {
    setColorType('rgb');
    const r = random(256);
    const g = random(256);
    const b = random(256);
    setColor(`rgb(${r}, ${g}, ${b})`);
  }

  useEffect(() => {
    if (colorType === 'rgb') {
      generateRgb();
    } else {
      generateHex();
    }
  }, [colorType]);

  return (
    <div 
      className="w-full min-h-[400px] flex flex-col text-white p-4 mt-10 rounded-lg shadow-md"
      style={{ backgroundColor: color }}
    >
      {/* Buttons */}
      <div className="flex justify-center gap-4">
        <button 
          onClick={generateHex}
          className="border px-4 py-2 bg-[#414141]"
        >
          Generate HEX Color
        </button>

        <button 
          onClick={generateRgb}
          className="border px-4 py-2 bg-[#414141]"
        >
          Generate RGB Color
        </button>

        <button
          onClick={() =>
            colorType === 'hex' ? generateHex() : generateRgb()
          }
          className="border px-4 py-2 bg-[#414141]"
        >
          Generate Random Color
        </button>
      </div>

      {/* Show Color */}
      <div className="flex flex-1 justify-center items-center text-5xl font-bold">
        {color}
      </div>
    </div>
  );
}

export default ColorGenerator;
