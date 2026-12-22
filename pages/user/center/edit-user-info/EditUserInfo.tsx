import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import http from '../../../../lib/http';
import MyHelmet from '../../../../components/MyHelmet';
import { Button } from 'antd';
import { UserInfo } from '../../../../types';

export default function Index(props: any) {
  const router = useRouter()

  const [userInfo,setUserInfo]  = useState<UserInfo>()

  useEffect(()=>{
    getUserInfo()
  },[])

  const getUserInfo = () => {
    http.post('/user/mod-init',{}).then((res:any) => {
      setUserInfo(res.userInit)
    }).catch(()=>{
      router.push(`/error`)
    })
  }

  return (
    <div>
      <MyHelmet
        title='个人信息-凌恒的博客'
      />
        个人信息页面，敬请期待后续更新。

        {userInfo?.isAdmin && <Button type='primary' onClick={() => router.push('/user/center/article-manage') }>文章管理</Button>}
    </div>
  )
}

