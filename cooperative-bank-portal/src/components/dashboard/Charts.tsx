import { Row, Col, Card } from 'antd'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  LineChart, Line, CartesianGrid,
} from 'recharts'
import { useTheme } from '../../context/ThemeContext'

const COLORS = ['#3B6D11', '#B4B2A9']

type BranchChartItem = {
  name: string
  customers: number
}

type DoughnutItem = {
  name: string
  value: number
}

type MonthlyItem = {
  month: string
  customers: number
}

type Props = {
  branchChartData: BranchChartItem[]
  doughnutData: DoughnutItem[]
  monthlyData: MonthlyItem[]
}

function Charts({ branchChartData, doughnutData, monthlyData }: Props) {
  const { isDark } = useTheme()

  const axisColor = isDark ? '#888' : '#666'
  const gridColor = isDark ? '#333' : '#eee'

  return (
    <>
      {/* Bar + Doughnut row */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>

        {/* Bar chart — customers per branch */}
        <Col xs={24} lg={14}>
          <Card title="Customers per Branch">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={branchChartData}>
                <XAxis
                  dataKey="name"
                  tick={{ fill: axisColor, fontSize: 12 }}
                />
                <YAxis tick={{ fill: axisColor, fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: isDark ? '#1f1f1f' : '#fff',
                    border: `1px solid ${isDark ? '#333' : '#e8e8e8'}`,
                    borderRadius: 8,
                    color: isDark ? '#fff' : '#000',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                  }}
                  cursor={{ fill: 'transparent' }}
                />
                <Bar
                  dataKey="customers"
                  fill="#185FA5"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        {/* Doughnut chart — active vs inactive */}
        <Col xs={24} lg={10}>
          <Card title="Customer Status">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={doughnutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  dataKey="value"
                >
                  {doughnutData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: isDark ? '#1f1f1f' : '#fff',
                    border: 'none',
                    borderRadius: 8,
                    color: isDark ? '#fff' : '#000',
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Col>

      </Row>

      {/* Line chart — monthly registrations */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col span={24}>
          <Card title="New Customer Registrations — 2026">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyData}>
                <CartesianGrid stroke={gridColor} strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  tick={{ fill: axisColor, fontSize: 12 }}
                />
                <YAxis tick={{ fill: axisColor, fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    background: isDark ? '#1f1f1f' : '#fff',
                    border: 'none',
                    borderRadius: 8,
                    color: isDark ? '#fff' : '#000',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="customers"
                  stroke="#185FA5"
                  strokeWidth={2}
                  dot={{ fill: '#185FA5', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>
    </>
  )
}

export default Charts