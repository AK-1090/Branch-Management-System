import { Row, Col, Card, Statistic } from 'antd'
import {
  BankOutlined,
  UserOutlined,
  CheckCircleOutlined,
  CloseCircleOutlined,
  CreditCardOutlined,
  CalendarOutlined,
} from '@ant-design/icons'

type Stats = {
  totalBranches: number
  totalCustomers: number
  activeCustomers: number
  inactiveCustomers: number
  totalLoans: number
  newThisMonth: number
}

type Props = {
  stats: Stats
}

function StatCards({ stats }: Props) {
  return (
    <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
      <Col xs={24} sm={12} lg={8}>
        <Card>
          <Statistic
            title="Total Branches"
            value={stats.totalBranches}
            prefix={<BankOutlined style={{ color: '#185FA5' }} />}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={8}>
        <Card>
          <Statistic
            title="Total Customers"
            value={stats.totalCustomers}
            prefix={<UserOutlined style={{ color: '#0F6E56' }} />}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={8}>
        <Card>
          <Statistic
            title="Active Customers"
            value={stats.activeCustomers}
            prefix={<CheckCircleOutlined style={{ color: '#3B6D11' }} />}
            valueStyle={{ color: '#3B6D11' }}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={8}>
        <Card>
          <Statistic
            title="Inactive Customers"
            value={stats.inactiveCustomers}
            prefix={<CloseCircleOutlined style={{ color: '#993C1D' }} />}
            valueStyle={{ color: '#993C1D' }}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={8}>
        <Card>
          <Statistic
            title="Total Loans"
            value={stats.totalLoans}
            prefix={<CreditCardOutlined style={{ color: '#854F0B' }} />}
          />
        </Card>
      </Col>
      <Col xs={24} sm={12} lg={8}>
        <Card>
          <Statistic
            title="New This Month"
            value={stats.newThisMonth}
            prefix={<CalendarOutlined style={{ color: '#534AB7' }} />}
            valueStyle={{ color: '#534AB7' }}
          />
        </Card>
      </Col>
    </Row>
  )
}

export default StatCards