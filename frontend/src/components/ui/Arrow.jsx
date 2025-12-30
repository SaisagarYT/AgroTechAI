import React from 'react'

const Arrow = ({direction,type}) => {
  return (
    type=="dark"?
    <i className={`${direction} border border-black py-2 px-3 rounded-full`}></i>
    :
    <i className={`${direction} border border-white py-2 px-3 rounded-full`}></i>
  )
}

export default Arrow;
