import React, { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet'

type Props = {
  title?:string,
  keywords?:string,
  description?:string
}

function MyHelmet(props:Props) {

  const [seoObj,setSeoObj] = useState({
    title: props.title || '凌恒的博客—热爱生活，热爱技术',
    keywords: props.keywords || '凌恒,个人网站,个人网页,个人站点,个人博客,个人主页',
    description: props.description || '凌恒的个人网站主页。我是一个初级前端攻城狮，热爱生活，热爱技术。网址www.lingheng.com'
  })
  
  return (
    <Helmet>
        <title>{seoObj.title}</title>
        <meta
          name="Keywords"
          content={seoObj.keywords}
        />
        <meta
          name="Description"
          content={seoObj.description}
        />
        <meta name="author" content="凌恒" />
        <meta name="Robots" content="All"/>
        <meta name="Distribution" content="Global"/>
      </Helmet>
  )
}

export default MyHelmet