import dynamic from 'next/dynamic'
const Album = dynamic(
    import('./Album')
  )
import React from 'react'
import withLayout from '../../components/Layout/index'

function Index(props:any) {
  return (
    <div>
      <Album {...props}/>
    </div>
  )
}


export default (props:any) => withLayout(<Index {...props}/>)