import React from 'react'
import ArticleItem from './ArticleItem'
import { ArticleItemType } from '../../types'

type Props = {
  articleList: ArticleItemType[]
}

function ArticleFlow(props: Props) {


  return (
    <div className='mt-article-flow'>
      {
        (props.articleList || []).map((item: ArticleItemType) => {
          return <ArticleItem data={item} key={item.id}></ArticleItem>
        })
      }
    </div>
  )
}

export default ArticleFlow