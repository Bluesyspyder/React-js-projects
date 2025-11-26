import { useState, useEffect } from 'react';
import { BsArrowLeftCircleFill, BsArrowRightCircleFill } from 'react-icons/bs';

function ImgSlider({ url = 'https://picsum.photos/v2/list', limit = 10, page = 1 }) {

  const [images, setImages] = useState([]);
  const [curr_slide, setCurr_slide] = useState(0);
  const [errorMsg, setErrorMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchImages(getUrl) {
    try {
      setLoading(true);
      const response = await fetch(`${getUrl}?page=${page}&limit=${limit}`);
      const data = await response.json();
      if (data) setImages(data);
      setLoading(false);
    } catch (e) {
      setErrorMsg(e.message);
      setLoading(false);
    }
  }

  useEffect(() => {
    if (url !== '') fetchImages(url);
  }, [url, page, limit]);

  const handlenext = () => {
    setCurr_slide(curr_slide === images.length - 1 ? 0 : curr_slide + 1);
  };

  const handleprev = () => {
    setCurr_slide(curr_slide === 0 ? images.length - 1 : curr_slide - 1);
  };

  if (loading) return <div className="h-screen flex justify-center items-center text-4xl">Loading...</div>;
  if (errorMsg) return <div className="h-screen flex justify-center items-center text-4xl">Error: {errorMsg}</div>;

  return (
    <div className='flex justify-center w-full mt-10'>
      <div className='flex justify-center items-center w-full max-w-[600px] h-[450px] relative'>

        {/* LEFT ARROW */}
        <BsArrowLeftCircleFill
          onClick={handleprev}
          className='absolute w-8 h-8 text-white z-20 cursor-pointer drop-shadow-[0_0_5px_#555] left-4'
        />

        {/* IMAGES */}
        {images.length > 0 &&
          images.map((imageItem, index) => (
            <img
              key={imageItem.id}
              src={imageItem.download_url}
              alt="slide"
              className={`absolute top-0 left-0 w-full h-full rounded-b-lg shadow-[0_0_7px_#666] transition-opacity duration-500 ${
                curr_slide === index ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))
        }

        {/* RIGHT ARROW */}
        <BsArrowRightCircleFill
          onClick={handlenext}
          className='absolute w-8 h-8 text-white z-20 cursor-pointer drop-shadow-[0_0_5px_#555] right-4'
        />

        {/* DOTS */}
        <span className='flex absolute bottom-4'>
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurr_slide(index)}
              className={`bg-white h-[15px] w-[15px] rounded-full mx-1 cursor-pointer ${
                curr_slide === index ? 'opacity-100' : 'opacity-40'
              }`}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

export default ImgSlider;
