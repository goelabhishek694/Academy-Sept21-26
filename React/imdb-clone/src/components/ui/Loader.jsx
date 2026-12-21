import React from 'react'

function Loader({fullscreen = false}) {
    const containerClass = fullscreen
    ? ""
    : ""
  return (
    <div className={containerClass}>
        <div className='w-12 h-12 border-4 broder-yellow-400 border-t-transparent rounded-full animate-spin'></div>
    </div>
  )
}

export default Loader
