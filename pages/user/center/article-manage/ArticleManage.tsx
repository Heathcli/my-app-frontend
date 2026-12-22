import React, { useEffect, useState } from 'react'
import { Button, Popconfirm, Segmented, message } from 'antd';
import { Space, Table, Tag } from 'antd';
import { SegmentedLabeledOption, SegmentedValue } from 'antd/es/segmented';
import styles from './index.module.less';
import { parseSearch } from '../../../../lib/util';
import http from '../../../../lib/http';
import moment from 'moment';
import Router from 'next/router';
import MyHelmet from '../../../../components/MyHelmet';


const { Column, ColumnGroup } = Table;

type DataType = {
  id: number,
  title: string,
  status: 0 | 1 | 2, // 0 - 发布；1 - 草稿/下线；2 - 回收站
  createdAt: string,
  updatedAt: string
}
export default function ArticleManage() {
  // 发布状态列表
  const [statusList, setStatusList] = useState<(SegmentedValue | SegmentedLabeledOption)[]>([
    {
      label: '已发布',
      value: 0
    },
    {
      label: '已下线',
      value: 1
    },
    {
      label: '回收站',
      value: 2
    },
    {
      label: '新建文章',
      value: 'addArticle'
    }
  ])
  // 当前选中的状态
  const [currentStatus, setCurrentStatus] = useState<number>(0)
  const [articleList, setArticleList] = useState<any>([])
  const [showDeleteModel, setShowDeleteModel] = useState<boolean>(false)
  const [showChangeLineModel, setShowChangeLineModel] = useState<boolean>(false)
  useEffect(() => {
    const initStatus = parseSearch(window.location.search).status
    if (initStatus) {
      setCurrentStatus(parseInt(initStatus))
    }
    getList(parseInt(initStatus))
  }, [])
  const getList = (status: number) => {
    http.post('/article/list', { status,checkAdmin: true }).then((res: any) => {
      setArticleList(res.articleList)
    })
  }
  // 切换tab时记录
  const switchStatus = (status: SegmentedValue) => {
    if (status === 'addArticle') {
      window.location.href = '/user/center/article-manage/publish-content'
    } else {
      setCurrentStatus(status as number)
      window.history.pushState(
        null,
        '',
        `${window.location.pathname}?status=${status}`
      );
    }
    getList(status as number)
  }

  const renderAction = (record: DataType) => {
    return <>
      <Button
        size='small'
        onClick={() => window.location.href = `/user/center/article-manage/publish-content/${record.id}`}>
        编辑
      </Button>
      <Popconfirm
        title={'是否要' + renderText(currentStatus) + '此篇文章'}
        onConfirm={() => handleArticle(record.id)}
        okText="确定"
        cancelText="取消"
      >
        <Button
          size='small'>
          {renderText(currentStatus)}
        </Button>
      </Popconfirm>

      {
        currentStatus !== 2 && <Popconfirm
          title={'是否要删除此篇文章'}
          onConfirm={() => handleArticle(record.id, true)}
          okText="确定"
          cancelText="取消"
        >
          <Button
            size='small'>
            删除
          </Button>
        </Popconfirm>
      }
    </>
  }

  const renderText = (currentStatus: number) => {
    switch (currentStatus) {
      case 0:
        return '下线'
      case 1:
        return '上线'
      case 2:
        return '恢复'
    }
  }

  const handleArticle = (id: number, isDelete: boolean = false) => {
    let api = ''
    switch (currentStatus) {
      case 0:
        api = '/article/offline'
        break;
      case 1:
        api = '/article/online'
        break;
      case 2:
        api = '/article/recovery'
        break;
    }
    if (isDelete) api = '/article/delete'
    http.post(api, { id }).then(res => {
      getList(currentStatus)
      message.success('操作成功')
    })
  }

  return (
    <>
      <MyHelmet
        title='文章管理-凌恒的博客'
      />
      <div className={styles.mt_articleManage}>
        <div className={styles.header}>
          <Segmented
            value={currentStatus}
            onChange={switchStatus}
            options={statusList}
            block={true} 
            onReset={undefined} 
            onResetCapture={undefined} />
          <Table dataSource={articleList} scroll={{ x: 1000 }}>
            <Column title="id" dataIndex="id" key="id" width={50} align='center' />
            <Column title="标题" dataIndex="title" key="title" width={400} align='center' />
            <Column title="创建时间" dataIndex="createdAt" key="createdAt" align='center'
              render={(_: any, record: DataType) => (
                moment(record.createdAt).format('YYYY-MM-DD HH:mm:ss')
              )}
            />
            <Column title="更新时间" dataIndex="updatedAt" key="updatedAt" align='center'
              render={(_: any, record: DataType) => (
                moment(record.updatedAt).format('YYYY-MM-DD HH:mm:ss')
              )}
            />
            <Column
              title="操作"
              key="action"
              fixed='right'
              width={260}
              align='center'
              render={(_: any, record: DataType) => (
                <Space size="middle">
                  {renderAction(record)}
                </Space>
              )}
            />
          </Table>
        </div>
      </div>
    </>
  )
}
