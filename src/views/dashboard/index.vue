<template>
  <div class="dashboard-container">
    <!-- 数据卡片区 -->
    <el-row :gutter="20" class="stat-cards">
      <el-col :xs="12" :sm="12" :lg="6">
        <div class="stat-card">
          <div class="stat-icon sales">
            <el-icon><TrendCharts /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-label">销售数据</div>
            <div class="stat-value">${{ formatNumber(salesData) }}</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6">
        <div class="stat-card">
          <div class="stat-icon revenue">
            <el-icon><Coin /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-label">达可</div>
            <div class="stat-value">{{ formatNumber(revenueData) }}</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6">
        <div class="stat-card">
          <div class="stat-icon orders">
            <el-icon><ShoppingCart /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-label">订单分量</div>
            <div class="stat-value">{{ orderCount }}</div>
          </div>
        </div>
      </el-col>
      <el-col :xs="12" :sm="12" :lg="6">
        <div class="stat-card">
          <div class="stat-icon users">
            <el-icon><User /></el-icon>
          </div>
          <div class="stat-info">
            <div class="stat-label">用户分量</div>
            <div class="stat-value">{{ userRatio }}</div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 图表区域 -->
    <el-row :gutter="20" class="charts-section">
      <!-- 左侧图表 -->
      <el-col :xs="24" :lg="16">
        <el-row :gutter="20">
          <!-- 销售数据折线图 -->
          <el-col :span="24">
            <div class="chart-card">
              <div class="chart-header">
                <span class="chart-title">销售数据</span>
                <div class="chart-legend">
                  <span class="legend-item"><i class="dot line"></i>分享</span>
                  <span class="legend-item active"><i class="dot filled"></i>分享</span>
                </div>
              </div>
              <div ref="salesChartRef" class="chart-content" />
            </div>
          </el-col>
          <!-- 订单数量柱状图 -->
          <el-col :xs="24" :sm="12">
            <div class="chart-card small">
              <div class="chart-header">
                <span class="chart-title">订单数量</span>
                <div class="chart-legend">
                  <span class="legend-item"><i class="dot"></i>分享</span>
                </div>
              </div>
              <div ref="orderChartRef" class="chart-content" />
            </div>
          </el-col>
          <!-- 表格区域 -->
          <el-col :xs="24" :sm="12">
            <div class="chart-card small">
              <div class="chart-header">
                <span class="chart-title">用户增长</span>
              </div>
              <div ref="userGrowthChartRef" class="chart-content" />
            </div>
          </el-col>
        </el-row>
      </el-col>

      <!-- 右侧数据仪表 -->
      <el-col :xs="24" :lg="8">
        <div class="dashboard-panel">
          <div class="panel-header">
            <span class="panel-title">数据仪表</span>
          </div>
          <div class="panel-content">
            <div class="platform-tabs">
              <span class="tab active">电商后台</span>
              <span class="tab">分析</span>
              <span class="tab">有效</span>
            </div>
            <div class="metrics-list">
              <div class="metric-item">
                <div class="metric-icon blue"><el-icon><DataAnalysis /></el-icon></div>
                <span class="metric-label">收率</span>
                <div class="metric-bar"><div class="bar-fill" style="width: 75%"></div></div>
              </div>
              <div class="metric-item">
                <div class="metric-icon green"><el-icon><PieChart /></el-icon></div>
                <span class="metric-label">分析</span>
                <div class="metric-bar"><div class="bar-fill green" style="width: 60%"></div></div>
              </div>
              <div class="metric-item">
                <div class="metric-icon cyan"><el-icon><Share /></el-icon></div>
                <span class="metric-label">分享</span>
                <div class="metric-bar"><div class="bar-fill cyan" style="width: 85%"></div></div>
              </div>
              <div class="metric-item">
                <div class="metric-icon orange"><el-icon><Share /></el-icon></div>
                <span class="metric-label">分享</span>
                <div class="metric-bar"><div class="bar-fill orange" style="width: 45%"></div></div>
              </div>
              <div class="metric-item">
                <div class="metric-icon purple"><el-icon><Document /></el-icon></div>
                <span class="metric-label">文章</span>
                <div class="metric-bar"><div class="bar-fill purple" style="width: 55%"></div></div>
              </div>
            </div>
          </div>
        </div>
      </el-col>
    </el-row>

    <!-- 表格区域 -->
    <div class="table-section">
      <div class="table-header">
        <span class="table-title">电商后台</span>
        <div class="table-actions">
          <el-input v-model="searchKeyword" placeholder="请输入搜索" class="search-input">
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
          <el-select v-model="filterType" placeholder="分页筛选" class="filter-select">
            <el-option label="全部" value="" />
            <el-option label="已完成" value="completed" />
            <el-option label="进行中" value="processing" />
          </el-select>
          <el-button type="primary" class="search-btn">搜索</el-button>
        </div>
      </div>
      <el-table :data="tableData" class="data-table">
        <el-table-column label="表格" width="140">
          <template #default="scope">
            <div class="table-cell-content">
              <span class="status-dot" :class="scope.row.status"></span>
              {{ scope.row.name }}
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="orders" label="订单" width="100" />
        <el-table-column prop="pagination" label="分页分按时" width="150" />
        <el-table-column prop="dateRange" label="电商店后端" width="150" />
        <el-table-column label="操作">
          <template #default>
            <el-button type="primary" link>全部详情</el-button>
            <el-button type="primary" link>点击详情</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import * as echarts from 'echarts'
import { TrendCharts, Coin, ShoppingCart, User, DataAnalysis, PieChart, Share, Document, Search } from '@element-plus/icons-vue'

// 数据卡片
const salesData = ref(838989)
const revenueData = ref(3888.82)
const orderCount = ref(23)
const userRatio = ref('13:0')

// 表格数据
const searchKeyword = ref('')
const filterType = ref('')
const tableData = ref([
  { name: '拼团订单• 0566', orders: 1990, pagination: '2020-1112.00', dateRange: '2015-22003', status: 'active' },
  { name: '拼团订单• db28', orders: 2020, pagination: '2020-1112.00', dateRange: '2015-22003', status: 'active' },
  { name: '拼团订单• 6d28', orders: 2020, pagination: '2020-1110.00', dateRange: '2015-22006', status: 'active' }
])

// 图表引用
const salesChartRef = ref(null)
const orderChartRef = ref(null)
const userGrowthChartRef = ref(null)

// 格式化数字
function formatNumber(num) {
  return num.toLocaleString()
}

// 销售趋势图
function initSalesChart() {
  const chart = echarts.init(salesChartRef.value)
  const option = {
    tooltip: { trigger: 'axis' },
    grid: { left: '3%', right: '4%', bottom: '10%', top: '15%', containLabel: true },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['01', '22', '33', '44', '56', '67', '78', '99'],
      axisLine: { lineStyle: { color: '#E5E5E5' } },
      axisLabel: { color: '#999' }
    },
    yAxis: {
      type: 'value',
      max: 1000,
      axisLine: { show: false },
      splitLine: { lineStyle: { color: '#F0F0F0', type: 'dashed' } },
      axisLabel: { color: '#999' }
    },
    series: [{
      name: '销售额',
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 8,
      data: [200, 300, 450, 550, 480, 420, 550, 600],
      lineStyle: { color: '#18BC7B', width: 3 },
      itemStyle: { color: '#18BC7B', borderWidth: 2, borderColor: '#fff' },
      areaStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: 'rgba(24, 188, 123, 0.3)' },
          { offset: 1, color: 'rgba(24, 188, 123, 0.05)' }
        ])
      },
      markPoint: {
        data: [{ type: 'max', name: '最高' }],
        symbol: 'circle',
        symbolSize: 50,
        label: { formatter: '{c}', color: '#fff', fontSize: 12 },
        itemStyle: { color: '#18BC7B' }
      }
    }]
  }
  chart.setOption(option)
  window.addEventListener('resize', () => chart.resize())
}

// 订单数量图
function initOrderChart() {
  const chart = echarts.init(orderChartRef.value)
  const option = {
    tooltip: { trigger: 'axis' },
    grid: { left: '3%', right: '4%', bottom: '15%', top: '10%', containLabel: true },
    xAxis: {
      type: 'category',
      data: ['1', '2', '3', '4', '5', '6'],
      axisLine: { lineStyle: { color: '#E5E5E5' } },
      axisLabel: { color: '#999' }
    },
    yAxis: {
      type: 'value',
      max: 100,
      axisLine: { show: false },
      splitLine: { lineStyle: { color: '#F0F0F0', type: 'dashed' } },
      axisLabel: { color: '#999' }
    },
    series: [{
      type: 'bar',
      barWidth: '50%',
      data: [
        { value: 60, itemStyle: { color: '#18BC7B' } },
        { value: 75, itemStyle: { color: '#3ED495' } },
        { value: 90, itemStyle: { color: '#18BC7B' } },
        { value: 65, itemStyle: { color: '#3ED495' } },
        { value: 80, itemStyle: { color: '#18BC7B' } },
        { value: 55, itemStyle: { color: '#3ED495' } }
      ],
      itemStyle: { borderRadius: [4, 4, 0, 0] }
    }]
  }
  chart.setOption(option)
  window.addEventListener('resize', () => chart.resize())
}

// 用户增长图
function initUserGrowthChart() {
  const chart = echarts.init(userGrowthChartRef.value)
  const option = {
    tooltip: { trigger: 'item' },
    series: [{
      type: 'pie',
      radius: ['55%', '75%'],
      center: ['50%', '50%'],
      avoidLabelOverlap: false,
      label: { show: false },
      data: [
        { value: 70, name: '增长', itemStyle: { color: '#18BC7B' } },
        { value: 30, name: '其他', itemStyle: { color: '#E8F5E9' } }
      ]
    }]
  }
  chart.setOption(option)
  window.addEventListener('resize', () => chart.resize())
}

onMounted(() => {
  initSalesChart()
  initOrderChart()
  initUserGrowthChart()
})
</script>

<style lang="scss" scoped>
.dashboard-container {
  padding: 20px;
  background: #F5F7FA;
  min-height: calc(100vh - 50px);

  // 数据卡片
  .stat-cards {
    margin-bottom: 20px;

    .stat-card {
      background: #fff;
      border-radius: 12px;
      padding: 20px;
      display: flex;
      align-items: center;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
      transition: transform 0.3s, box-shadow 0.3s;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      }

      .stat-icon {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 15px;

        .el-icon {
          font-size: 24px;
          color: #fff;
        }

        &.sales { background: linear-gradient(135deg, #18BC7B, #3ED495); }
        &.revenue { background: linear-gradient(135deg, #18BC7B, #3ED495); }
        &.orders { background: linear-gradient(135deg, #18BC7B, #3ED495); }
        &.users { background: linear-gradient(135deg, #18BC7B, #3ED495); }
      }

      .stat-info {
        .stat-label {
          font-size: 14px;
          color: #909399;
          margin-bottom: 5px;
        }

        .stat-value {
          font-size: 24px;
          font-weight: 600;
          color: #303133;
        }
      }
    }
  }

  // 图表区域
  .charts-section {
    margin-bottom: 20px;
  }

  .chart-card {
    background: #fff;
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);

    &.small {
      .chart-content {
        height: 200px;
      }
    }

    .chart-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;

      .chart-title {
        font-size: 16px;
        font-weight: 600;
        color: #303133;
      }

      .chart-legend {
        display: flex;
        gap: 15px;

        .legend-item {
          font-size: 12px;
          color: #909399;
          display: flex;
          align-items: center;
          gap: 5px;

          .dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: #E5E5E5;

            &.line { background: transparent; border: 2px solid #18BC7B; }
            &.filled { background: #18BC7B; }
          }

          &.active {
            color: #18BC7B;
          }
        }
      }
    }

    .chart-content {
      height: 250px;
    }
  }

  // 右侧面板
  .dashboard-panel {
    background: #fff;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);
    height: 100%;

    .panel-header {
      margin-bottom: 20px;

      .panel-title {
        font-size: 16px;
        font-weight: 600;
        color: #303133;
      }
    }

    .platform-tabs {
      display: flex;
      gap: 15px;
      margin-bottom: 25px;

      .tab {
        font-size: 13px;
        color: #909399;
        cursor: pointer;
        padding: 5px 10px;
        border-radius: 4px;
        transition: all 0.3s;

        &.active {
          background: #18BC7B;
          color: #fff;
        }

        &:hover:not(.active) {
          color: #18BC7B;
        }
      }
    }

    .metrics-list {
      .metric-item {
        display: flex;
        align-items: center;
        margin-bottom: 18px;

        .metric-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-right: 12px;

          .el-icon { font-size: 16px; color: #fff; }

          &.blue { background: #409EFF; }
          &.green { background: #18BC7B; }
          &.cyan { background: #00BCD4; }
          &.orange { background: #E6A23C; }
          &.purple { background: #9C27B0; }
        }

        .metric-label {
          font-size: 14px;
          color: #606266;
          width: 50px;
        }

        .metric-bar {
          flex: 1;
          height: 8px;
          background: #F0F0F0;
          border-radius: 4px;
          overflow: hidden;

          .bar-fill {
            height: 100%;
            background: #409EFF;
            border-radius: 4px;
            transition: width 0.5s ease;

            &.green { background: #18BC7B; }
            &.cyan { background: #00BCD4; }
            &.orange { background: #E6A23C; }
            &.purple { background: #9C27B0; }
          }
        }
      }
    }
  }

  // 表格区域
  .table-section {
    background: #fff;
    border-radius: 12px;
    padding: 20px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.04);

    .table-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;

      .table-title {
        font-size: 16px;
        font-weight: 600;
        color: #303133;
      }

      .table-actions {
        display: flex;
        gap: 10px;

        .search-input {
          width: 200px;
        }

        .filter-select {
          width: 120px;
        }

        .search-btn {
          background: #18BC7B;
          border-color: #18BC7B;

          &:hover {
            background: #14A66D;
            border-color: #14A66D;
          }
        }
      }
    }

    .data-table {
      .table-cell-content {
        display: flex;
        align-items: center;
        gap: 8px;

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #909399;

          &.active { background: #18BC7B; }
          &.pending { background: #E6A23C; }
          &.error { background: #F56C6C; }
        }
      }
    }
  }
}
</style>
