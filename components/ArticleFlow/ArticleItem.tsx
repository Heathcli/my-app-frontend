import React from 'react'
import { ArticleItemType } from '../../types'
import moment from 'moment'

type Props = {
  data:ArticleItemType
}

function ArticleItem(props:Props) {

  const { data } = props

  return (
    <a className='mt-article-item' href={`/article/${data.id}`}>
      <h1 className='title'>{data.title}</h1>
      <h2 className='description'>{data.text}</h2>
      <div className='bar'>
        <p className='author'>{data.author}</p>  
        <p className='time'>{moment(data.createdAt).format('YYYY-MM-DD HH:mm:ss')}</p> 
      </div>
    </a>
  )
}

export default ArticleItem