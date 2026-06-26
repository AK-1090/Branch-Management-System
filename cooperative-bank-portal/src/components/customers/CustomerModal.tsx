import { Modal, Form, Input, Select, Row, Col } from 'antd'
import type { FormInstance } from 'antd'
import type { Customer } from '../../types'

type Props = {
  open: boolean
  editingCustomer: Customer | null
  form: FormInstance
  saveLoading: boolean
  onSave: (values: Omit<Customer, '_id' | 'branchId'>) => void
  onCancel: () => void
}

function CustomerModal({
  open,
  editingCustomer,
  form,
  saveLoading,
  onSave,
  onCancel,
}: Props) {
  return (
    <Modal
      title={editingCustomer ? 'Edit Customer' : 'Add Customer'}
      open={open}
      onCancel={onCancel}
      onOk={() => form.submit()}
      okText={editingCustomer ? 'Update' : 'Add'}
      confirmLoading={saveLoading}
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onSave}
        style={{ marginTop: 16 }}
      >
        <Row gutter={[12, 0]}>
          <Col span={12}>
            <Form.Item
              label="Customer Code"
              name="code"
              rules={[{ required: true, message: 'Please enter code' }]}
            >
              <Input placeholder="C00101" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Full Name"
              name="name"
              rules={[{ required: true, message: 'Please enter name' }]}
            >
              <Input placeholder="Ravi Kulkarni" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Mobile"
              name="mobile"
              rules={[
                { required: true, message: 'Please enter mobile' },
                {
                  pattern: /^[0-9]{10}$/,
                  message: 'Enter valid 10 digit number',
                },
              ]}
            >
              <Input placeholder="9876543210" maxLength={10} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: 'Please enter email' },
                { type: 'email', message: 'Enter valid email' },
              ]}
            >
              <Input placeholder="example@email.com" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Address"
              name="address"
              rules={[{ required: true, message: 'Please enter address' }]}
            >
              <Input placeholder="Belgavi" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="Status"
              name="status"
              rules={[{ required: true, message: 'Please select status' }]}
            >
              <Select
                placeholder="Select status"
                options={[
                  { value: 'active', label: 'Active' },
                  { value: 'inactive', label: 'Inactive' },
                ]}
              />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  )
}

export default CustomerModal