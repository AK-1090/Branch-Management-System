import { Card, Select, Typography } from 'antd'

const { Text } = Typography

type Branch = {
  value: string
  label: string
}

type Props = {
  branches: Branch[]
  onSelect: (branchId: string) => void
}

function BranchSelector({ branches, onSelect }: Props) {
  return (
    <Card
      title="Select Branch to View Customers"
      style={{ marginBottom: 24 }}
    >
      <Text
        type="secondary"
        style={{ display: 'block', marginBottom: 12 }}
      >
        Select a branch from the dropdown to load its customer list
      </Text>
      <Select
        placeholder="— Select branch —"
        size="large"
        style={{ width: 340 }}
        options={branches}
        onChange={onSelect}
      />
    </Card>
  )
}

export default BranchSelector