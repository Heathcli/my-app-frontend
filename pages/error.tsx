import type { GetServerSideProps, NextPage } from 'next'
import withLayout from '../components/Layout'
import { Button, Form, Input, Modal, message } from 'antd'
import { useState } from 'react'
import http from '../lib/http'
import { useRouter } from 'next/router'
import MyHelmet from '../components/MyHelmet'

const Error: NextPage = (props: any) => {
    const router = useRouter()
    const [form] = Form.useForm();

    const [loginModel, setLoginModel] = useState(false)
    const [loginState, setLoginState] = useState(true)

    const submit = () => {
        let api = '/user/register'
        if (loginState) api = '/user/login'
        form.validateFields().then((values) => {
            http.post(api, values).then((res:any) => {
                const { token } = res.userInfo
                message.success(loginState ? '登录成功' : '注册成功')
                if (loginState) {
                    var now = new Date();
                    //设置时间
                    now.setTime(now.getTime() + 24 * 60 * 60 * 1000);
                    document.cookie = `token=${token};expires='+${now.toUTCString()}`
                    router.push('/')
                }
                form.setFieldsValue({ user_name: '', password: '' })
            })
        })


    }

    return (
        <div style={{
            margin: '100px auto 0', textAlign: 'center',
            fontSize: '18px',
            fontWeight: '700',
        }}>
            <MyHelmet
                title='访问出错啦-凌恒的博客'
            />
            <div>
                访问失败，有以下原因：此页面需要登录才能查看；页面不存在；没有权限查看。请点击下方按钮登陆后重试。
            </div>
            <Button style={{ width: '60px', marginTop: '20px' }} type='primary' onClick={() => setLoginModel(true)}>登录</Button>
            <Modal
                title={loginState ? '登录' : '注册'}
                open={loginModel}
                okText={loginState ? '登录' : '注册'}
                cancelText='取消'
                onOk={submit}
                onCancel={() => setLoginModel(false)}>
                <Form
                    form={form}
                    name="control-hooks"
                    style={{ maxWidth: 600 }}
                >
                    <Form.Item name="user_name" label="用户名" rules={[{ required: true }]}>
                        <Input />
                    </Form.Item>
                    <Form.Item name="password" label="密码" rules={[{ required: true }]}>
                        <Input.Password />
                    </Form.Item>
                    <div>
                        {loginState ? '没' : '已'}有账号？点此<p style={{ display: 'inline', color: '#1677ff' }} onClick={() => setLoginState(!loginState)}>{loginState ? '注册' : '登录'}</p>
                    </div>
                </Form>
            </Modal>
        </div>
    )
}

export default (props: any) => withLayout(<Error {...props} />)
