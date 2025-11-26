import { useState } from 'react'
import { FaStar } from 'react-icons/fa'

function StarRatings({ noofstars = 15 }) {
  const [rating, setRating] = useState(0)
  const [hover, setHover] = useState(0)

  return (
    <div className="w-full min-h-[200px] flex justify-center items-center py-6">
      {[...Array(noofstars)].map((_, index) => {
        index += 1
        return (
          <FaStar
            key={index}
            size={40}
            className={
              index <= (hover || rating)
                ? 'text-[#fff700]'
                : 'text-black'
            }
            onClick={() => setRating(index)}
            onMouseEnter={() => setHover(index)}
            onMouseLeave={() => setHover(0)}
          />
        )
      })}
    </div>
  )
}

export default StarRatings
