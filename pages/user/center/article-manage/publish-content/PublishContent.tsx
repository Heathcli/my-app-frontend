import '@wangeditor/editor/dist/css/style.css' // 引入 css
import React, { useState, useEffect } from 'react'
import { IDomEditor, IEditorConfig, IToolbarConfig } from '@wangeditor/editor'
import { Button, Form, Input, Upload, message } from 'antd'
import http from '../../../../../lib/http'
import { useRouter } from 'next/router';
import styles from './index.module.less'
import MyHelmet from '../../../../../components/MyHelmet';
import dynamic from 'next/dynamic';

type InsertFnType = (url: string, alt: string, href: string) => void
type Props = {
    type: 'edit' | 'add'
}
const Toolbar = dynamic(
    () => import('@wangeditor/editor-for-react').then(mod => mod.Toolbar),
    {
        ssr: false   //这个要加上,禁止使用 SSR
    }
)
const Editor = dynamic(
    () => import('@wangeditor/editor-for-react').then(mod => mod.Editor),
    {
        ssr: false   //这个要加上,禁止使用 SSR
    }
)
function PublishContent(props: Props) {
    const router = useRouter()
    // editor 实例
    const [editor, setEditor] = useState<IDomEditor | null>(null)
    // 编辑器内容
    const [html, setHtml] = useState<string>('')
    const [loading, setLoading] = useState<boolean>(false)
    // form实例
    const [form] = Form.useForm();


    // 模拟 ajax 请求，异步设置 html
    useEffect(() => {
        if (props.type === 'edit') {
            modInit(router.query.id as number | string)
        }
    }, [])
    // 及时销毁 editor ，重要！
    useEffect(() => {
        return () => {
            if (editor == null) return
            editor.destroy()
            setEditor(null)
        }
    }, [editor])

    // 工具栏配置
    const toolbarConfig: Partial<IToolbarConfig> = {
        excludeKeys: [
            'bgColor',
            'lineHeight',
            'todo',
            'emotion',
            'group-video',
            'insertTable',
            'fullScreen',
            'insertImage',
            'sup',
            'sub'
        ]
    }

    // 编辑器配置
    const editorConfig: Partial<IEditorConfig> = {
        MENU_CONF: {
            uploadImage: {
                // 上传图片
                async customUpload(file: File, insertFn: InsertFnType) {
                    http.upload('/article/upload', 'image', file,).then((res: any) => {
                        if (res.url) {
                            insertFn(res.url, '', '')
                        }
                    }).catch(() => {

                    })
                },
                // 上传错误，或者触发 timeout 超时
                onError(file: File, err: any, res: any) {
                    message.error('上传图片超时，请稍后重试')
                }
            },
            // 代码块支持
            codeSelectLang: {
                codeLangs: [
                    { text: 'CSS', value: 'css' },
                    { text: 'HTML', value: 'html' },
                    { text: 'Javascript', value: 'Javascript' },
                    { text: 'Typescript', value: 'Typescript' }
                ]
            }
        },
        placeholder: '请输入内容...',
    }

    const modInit = (id: number | string) => {
        http.post('/article/mod-init', { id }).then((res: any) => {
            const { article } = res
            form.setFieldValue('title', article.title)
            setHtml(article.content)
        }).catch(() => {

        })
    }

    const submit = () => {
        if (loading) return
        form.validateFields().then((values: any) => {
            if (values) {
                let params = { ...values, text: editor?.getText(), content: html }
                let api = '/article/add'
                if (props.type === 'edit') {
                    api = '/article/mod'
                    params.id = router.query.id
                }
                http.post(api, params).then((res) => {
                    message.success('保存成功，请到文章管理页发布')
                    setLoading(false)
                    goBack()
                }).catch(() => {
                    setLoading(false)
                })
            }
        })
    }

    const goBack = () => {
        window.history.back();
    }

    return (
        <div className={styles.mt_publish_content}>
            <MyHelmet
                title={props.type === 'add' ? '新建' : '编辑' + '文章-凌恒的博客'}
            />
            <Form name="content-name" form={form}>
                <Form.Item
                    label="文章标题"
                    name="title"
                    rules={[
                        { required: true, message: '请输入文章标题' },
                        {
                            validator(_, value) {
                                if (value && value.length !== 0 && value.trim().length === 0) {
                                    return Promise.reject(new Error('文章标题不可为空'));
                                }
                                return Promise.resolve()
                            }
                        }
                    ]}
                >
                    <Input placeholder='请输入文章标题'></Input>
                </Form.Item>
            </Form>
            <div style={{ border: '1px solid #ccc', zIndex: 100 }}>
                <Toolbar
                    editor={editor}
                    defaultConfig={toolbarConfig}
                    mode="default"
                    style={{ borderBottom: '1px solid #ccc' }}
                />
                <Editor
                    defaultConfig={editorConfig}
                    value={html}
                    onCreated={setEditor}
                    onChange={editor => setHtml(editor.getHtml())}
                    mode="default"
                    style={{ height: '500px', overflowY: 'hidden' }}
                />
            </div>
            <div className={styles.submit_btn}>
                <Button type='primary' loading={loading} onClick={submit}>保存草稿</Button>
                <Button style={{ marginLeft: '10px' }} loading={loading} onClick={goBack}>返回</Button>
            </div>
        </div>
    )
}

export default PublishContent