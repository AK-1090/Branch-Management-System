import { Button, Row, Col, Input, Select, Dropdown } from 'antd'
import { PlusOutlined, DownloadOutlined } from '@ant-design/icons'
import type { MenuProps } from 'antd'

type Props = {
  searchText: string
  statusFilter: string
  onSearchChange: (value: string) => void
  onStatusChange: (value: string) => void
  onExportExcel: () => void
  onExportPDF: () => void
  onAdd: () => void
}

function CustomerFilterBar({
  searchText,
  statusFilter,
  onSearchChange,
  onStatusChange,
  onExportExcel,
  onExportPDF,
  onAdd,
}: Props) {

  const exportMenuItems: MenuProps['items'] = [
    {
      key: 'excel',
      label: 'Export Excel',
      icon: <DownloadOutlined style={{ color: '#3B6D11' }} />,
      onClick: onExportExcel,
    },
    {
      key: 'pdf',
      label: 'Export PDF',
      icon: <DownloadOutlined style={{ color: '#993C1D' }} />,
      onClick: onExportPDF,
    },
  ]

  return (
    <Row gutter={[12, 12]} style={{ marginBottom: 16 }}>
      <Col xs={24} sm={5}>
        <Input.Search
          style={{ width: '100%' }}
          placeholder="Search by name or mobile..."
          value={searchText}
          onChange={(e) => onSearchChange(e.target.value)}
          allowClear
        />
      </Col>
      <Col xs={24} sm={6}>
        <Select
          value={statusFilter}
          onChange={onStatusChange}
          style={{ width: '100%' }}
          options={[
            { value: 'all', label: 'All Status' },
            { value: 'active', label: 'Active' },
            { value: 'inactive', label: 'Inactive' },
          ]}
        />
      </Col>
      <Col
        xs={24}
        sm={8}
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          gap: 8,
        }}
      >
        <Dropdown
          menu={{ items: exportMenuItems }}
          placement="bottomRight"
        >
          <Button icon={<DownloadOutlined />}>Export</Button>
        </Dropdown>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={onAdd}
        >
          Add Customer
        </Button>
      </Col>
    </Row>
  )
}

export default CustomerFilterBar