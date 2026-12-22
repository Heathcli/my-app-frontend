import type { NextPage } from 'next'
import http from '../lib/http'
import withLayout from '../components/Layout'
import ArticleFlow from '../components/ArticleFlow'
import MyHelmet from '../components/MyHelmet'

const Home: NextPage = (props: any) => {

  return (
    <div>
      <MyHelmet/>
      <ArticleFlow articleList={props.articleList}></ArticleFlow>
    </div>
  )
}

export default Home
