import React from 'react'

const Card = (props) => {
  return (
    <div>
      <a href={props.ele.url}>
          <div className='h-44 w-40 overflow-hidden rounded-xl'>
            <img src={props.ele.download_url} alt="" className='h-full w-full object-cover' />
          </div>
        </a>
    </div>
  )
}

export default Card
