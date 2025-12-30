import React from 'react'

const LandingpageDeisgnLabel = ({text,color,bg,size,rotation}) => {
  return (
    <h1 className={`text-${size} font-medium px-5 py-2 items-center w-fit ${color} ${bg} rounded-3xl ${rotation} mt-10`}>{text}</h1>
  )
}

export default LandingpageDeisgnLabel
