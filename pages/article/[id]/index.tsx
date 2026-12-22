import dynamic from 'next/dynamic'
const ArticleDetail = dynamic(
    import('./ArticleDetail')
  )
import React from 'react'
import withLayout from '../../../components/Layout/index'
import http from '../../../lib/http'

function Index(props:any) {
  return (
    <div>
      <ArticleDetail {...props}/>
    </div>
  )
}

export const getServerSideProps = async (context: any) => {

    const { params:{ id } } = context
  
    // 调用外部 API 获取博文列表
    let res:any = await http.post('/article/detail', { id })
  
    return {
      props: {
        articleDetail:res.articleDetail
      }
    }
  
    // 通过返回 { props: { posts } } 对象，Blog 组件
    // 在构建时将接收到 `posts` 参数
  
  }

export default (props:any) => withLayout(<Index {...props}/>)