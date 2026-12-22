import dynamic from 'next/dynamic'
const Home = dynamic(
    import('./Home')
  )
import React from 'react'
import withLayout from '../components/Layout/index'
import http from '../lib/http'

function Index(props:any) {
  return (
    <div>
      <Home {...props}/>
    </div>
  )
}

export const getServerSideProps = async (context: any) => {

  // 调用外部 API 获取博文列表
  let res: any = await http.post('/article/list', { status: 0, noNeedLogin: true })

  return {
    props: {
      articleList: res.articleList
    }
  }

  // 通过返回 { props: { posts } } 对象，Blog 组件
  // 在构建时将接收到 `posts` 参数

}



export default (props:any) => withLayout(<Index {...props}/>)