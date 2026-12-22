import React, { useEffect } from 'react'
import Router from "next/router"
import styles from './index.module.less'
import { ArticleItemType } from '../../../types'
import moment from 'moment'
import { isNodeEnv } from '../../../lib/util'
import MyHelmet from '../../../components/MyHelmet'
import lodash from 'lodash'

type Props = {
  articleDetail: ArticleItemType
}

function ArticleDetail(props: Props) {

  const articleDetail = lodash.get(props,'articleDetail',{})
  const title = lodash.get(articleDetail,'title','')
  const content = lodash.get(articleDetail,'content','')
  const createdAt = lodash.get(articleDetail,'createdAt','')
  const author = lodash.get(articleDetail,'author','')
  const text = lodash.get(articleDetail,'text','')

  useEffect(() => {
    if (!props.articleDetail.title) {
      Router.push('/error')
    }
  }, [])

  return (
    <div className={styles.mt_article_detail}>
      <MyHelmet
        title={`${title}-凌恒的博客`}
        keywords={title}
        description={text}
      />
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.bar}>{author} · {moment(createdAt).format('YYYY-MM-DD HH:mm:ss')}</div>
      <span className={styles.line}></span>
      <div className={styles.content_view}>
        <div dangerouslySetInnerHTML={{ __html: content }}></div>
      </div>

    </div>
  )
}

export default ArticleDetail