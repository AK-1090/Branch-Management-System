import { Typography, message, Spin } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import api from '../apis/axios'
import { useTheme } from '../context/ThemeContext'
import Navbar from '../components/Navbar'
import StatCards from '../components/dashboard/StatCards'
import BranchSelector from '../components/dashboard/BranchSelector'
import Charts from '../components/dashboard/Charts'

const { Title, Text } = Typography

function Dashboard() {
  const navigate = useNavigate()
  const { isDark } = useTheme()

  const [stats, setStats] = useState({
    totalBranches: 0,
    totalCustomers: 0,
    activeCustomers: 0,
    inactiveCustomers: 0,
    totalLoans: 0,
    newThisMonth: 0,
  })
  const [branches, setBranches] = useState([])
  const [branchChartData, setBranchChartData] = useState([])
  const [monthlyData, setMonthlyData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, branchesRes, branchChartRes, monthlyRes] =
          await Promise.all([
            api.get('/dashboard/stats'),
            api.get('/branches'),
            api.get('/dashboard/customers-per-branch'),
            api.get('/dashboard/monthly-registrations'),
          ])

        setStats(statsRes.data)
        setBranches(
          branchesRes.data.map((b: any) => ({
            value: b._id,
            label: `${b.code} — ${b.name}`,
          }))
        )
        setBranchChartData(branchChartRes.data)
        setMonthlyData(monthlyRes.data)
      } catch (err) {
        message.error('Failed to load dashboard data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleBranchSelect = (branchId: string) => {
    navigate(`/customers?branchId=${branchId}`)
  }

  // Doughnut data
  const doughnutData = [
    { name: 'Active', value: stats.activeCustomers },
    { name: 'Inactive', value: stats.inactiveCustomers },
  ]

  return (
    <div style={{ minHeight: '100vh', background: isDark ? '#303030' : '#f0f2f5' }}>

      <Navbar />

      <Spin spinning={loading}>
        <div style={{ padding: 24, paddingTop: 80 }}>

          <Title level={4} style={{ marginBottom: 4 }}>Dashboard</Title>
          <Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>
            Welcome back, Admin
          </Text>

          <StatCards stats={stats} />

          <BranchSelector
            branches={branches}
            onSelect={handleBranchSelect}
          />

          <Charts
            branchChartData={branchChartData}
            doughnutData={doughnutData}
            monthlyData={monthlyData}
          />

        </div>
      </Spin>

    </div>
  )
}

export default Dashboard