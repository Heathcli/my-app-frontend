import React from 'react'
import Header from './Header'

export function Layout(props: any) {

  return (
    <div className='mt-layout'>
        <div className='header-box'>
            <Header/>
        </div>
        <div className='layout-box'>
        {props.children}
        </div>
        <a className='layout-bottom' href='https://beian.miit.gov.cn' rel='noopener noreferrer' target='_blank'>陕ICP备2023001750号</a>
    </div>
  )
}

const withLayout = (Ele: JSX.Element)  => {
    return <Layout>
         {Ele}
    </Layout>
}
export default withLayout
