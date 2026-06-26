import { Form, Input, Button, Typography, message, ConfigProvider, theme } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { BankOutlined, LockOutlined, MailOutlined } from '@ant-design/icons'
import api from '../apis/axios'
import bankIllustration from '../assets/bank-illustration.svg'

const { Title, Text } = Typography

function Login() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)

  const handleLogin = async (values: { email: string; password: string }) => {
    try {
      setLoading(true)
      const res = await api.post('/auth/login', values)
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      message.success('Login successful!')
      navigate('/dashboard')
    } catch (err: any) {
      message.error(err.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: { colorPrimary: '#185FA5' }
      }}
    >
      <div style={{ display: 'flex', minHeight: '100vh' }}>

        {/* Left panel — login form */}
        <div
          className="login-left-panel"
          style={{
            width: 480,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 48,
            background: '#f8f9fb',
          }}
        >
          <div style={{ width: '100%', maxWidth: 360 }}>

            {/* Logo */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 36,
            }}>
              <div style={{
                width: 42,
                height: 42,
                background: 'linear-gradient(135deg, #2d1b69 0%, #534AB7 60%, #7c6fd4 100%)',
                borderRadius: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <BankOutlined style={{ fontSize: 22, color: '#fff' }} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: '#0f3460', lineHeight: 1.2 }}>
                  Cooperative Bank
                </div>
                <div style={{ fontSize: 11, color: '#888' }}>
                  Management System
                </div>
              </div>
            </div>

            {/* Header */}
            <div style={{ marginBottom: 32 }}>
              <Title level={3} style={{ margin: 0, color: '#0f3460' }}>
                Welcome back 👋
              </Title>
              <Text type="secondary" style={{ fontSize: 14 }}>
                Sign in to your staff account to continue
              </Text>
            </div>

            {/* Form */}
            <Form layout="vertical" onFinish={handleLogin}>

              <Form.Item
                label={<Text strong style={{ fontSize: 13 }}>Email address</Text>}
                name="email"
                rules={[{ required: true, message: 'Please enter your email' }]}
              >
                <Input
                  prefix={<MailOutlined style={{ color: '#185FA5' }} />}
                  placeholder="admin@bank.com"
                  size="large"
                  style={{ borderRadius: 8 }}
                />
              </Form.Item>

              <Form.Item
                label={<Text strong style={{ fontSize: 13 }}>Password</Text>}
                name="password"
                rules={[{ required: true, message: 'Please enter your password' }]}
              >
                <Input.Password
                  prefix={<LockOutlined style={{ color: '#185FA5' }} />}
                  placeholder="Enter your password"
                  size="large"
                  style={{ borderRadius: 8 }}
                />
              </Form.Item>

              <Form.Item style={{ marginBottom: 0, marginTop: 8 }}>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  loading={loading}
                  style={{
                    width: '100%',
                    borderRadius: 8,
                    height: 48,
                    fontSize: 15,
                    fontWeight: 600,
                    background: 'linear-gradient(135deg, #2d1b69 0%, #534AB7 60%, #7c6fd4 100%)',
                    border: 'none',
                  }}
                >
                  Sign in
                </Button>
              </Form.Item>

            </Form>

            {/* Footer */}
            <div style={{ marginTop: 40, textAlign: 'center' }}>
              <Text type="secondary" style={{ fontSize: 12 }}>
                © 2026 Cooperative Bank Management. All rights reserved.
              </Text>
            </div>

          </div>
        </div>

        {/* Right panel — illustration */}
        <div
          className="login-right-panel"
          style={{
            flex: 1,
            background: 'linear-gradient(135deg, #2d1b69 0%, #534AB7 60%, #7c6fd4 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 48,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
        

          {/* Illustration */}
          <div style={{
            background: 'rgba(255,255,255,0.1)',
            borderRadius: 24,
            padding: 48,
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)',
            marginBottom: 40,
          }}>
            <img
              src={bankIllustration}
              alt="Bank illustration"
              style={{
                width: 220,
                height: 220,
                filter: 'brightness(0) invert(1)',
              }}
            />
          </div>

          {/* Text */}
          <Title
            level={3}
            style={{ color: '#fff', margin: 0, textAlign: 'center' }}
          >
            Manage with Confidence
          </Title>
          <Text style={{
            color: 'rgba(255,255,255,0.75)',
            fontSize: 14,
            textAlign: 'center',
            maxWidth: 300,
            marginTop: 12,
            lineHeight: 1.7,
            display: 'block',
          }}>
            A complete solution for managing branches, customers, and banking
            operations in one place.
          </Text>

          {/* 3 feature pills */}
          <div style={{
            display: 'flex',
            gap: 10,
            marginTop: 32,
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}>
            {['Branch Management', 'Customer CRUD', 'Analytics'].map(label => (
              <div key={label} style={{
                padding: '6px 14px',
                background: 'rgba(255,255,255,0.15)',
                borderRadius: 20,
                color: '#fff',
                fontSize: 12,
                border: '1px solid rgba(255,255,255,0.2)',
                backdropFilter: 'blur(4px)',
              }}>
                {label}
              </div>
            ))}
          </div>

        </div>

      </div>
    </ConfigProvider>
  )
}

export default Login