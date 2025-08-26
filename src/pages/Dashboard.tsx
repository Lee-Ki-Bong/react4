import { ChartBarInteractive } from '@/features/sales/BarChartArea'
import ChartArea from '@/features/sales/ChartArea'
import { ChartPieLabel } from '@/features/sales/PieChartArea'

const Dashboard = () => {
  return (
    <div>
      <ChartArea />
      <ChartBarInteractive />
      <ChartPieLabel />
    </div>
  )
}

export default Dashboard
