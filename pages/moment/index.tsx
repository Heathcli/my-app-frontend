import dynamic from 'next/dynamic'
const Moment = dynamic(
    import('./Moment')
  )
import React from 'react'
import withLayout from '../../components/Layout/index'

function Index(props:any) {
  return (
    <div>
      <Moment {...props}/>
    </div>
  )
}


export default (props:any) => withLayout(<Index {...props}/>)