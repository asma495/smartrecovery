// components/Dashboard.js
import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import axios from 'axios';
import '../css/Dashboard.css';

const Dashboard = ({ onLogout, onNavigate, activePage, userInfo }) => {
  // Data for charts
  const barChartData = [
    { month: 'Jan', sales: 12500, category: 'Category A' },
    { month: 'Feb', sales: 18700, category: 'Category B' },
    { month: 'Mar', sales: 14900, category: 'Category A' },
    { month: 'Apr', sales: 22300, category: 'Category B' },
    { month: 'May', sales: 17800, category: 'Category A' },
    { month: 'Jun', sales: 19500, category: 'Category B' },
  ];

  const lineChartData = [
    { month: 'Jan', revenue: 42000 },
    { month: 'Feb', revenue: 51000 },
    { month: 'Mar', revenue: 48000 },
    { month: 'Apr', revenue: 62000 },
    { month: 'May', revenue: 55000 },
    { month: 'Jun', revenue: 69000 },
  ];

  const donutChartData = [
    { label: 'Sales Orders', value: 7500, color: '#fc9e5b' },
    { label: 'Draft Orders', value: 7500, color: '#6ea6ff' },
    { label: 'Done Orders', value: 15000, color: '#8b5cf6' },
  ];

  const pieChartData = [
    { label: 'Region A', value: 45, color: '#6ea6ff' },
    { label: 'Region B', value: 30, color: '#fc9e5b' },
    { label: 'Region D', value: 25, color: '#8b5cf6' },
  ];

  // Calculate max values for scaling
  const maxBarValue = Math.max(...barChartData.map(d => d.sales));
  const maxLineValue = Math.max(...lineChartData.map(d => d.revenue));

  // Calculate donut chart values
  const totalOrders = donutChartData.reduce((sum, item) => sum + item.value, 0);
  const circumference = 2 * Math.PI * 45;
  let accumulatedLength = 0;
  const donutSegments = donutChartData.map(item => {
    const dashLength = (item.value / totalOrders) * circumference;
    const dashArray = `${dashLength} ${circumference}`;
    const dashOffset = -accumulatedLength;
    accumulatedLength += dashLength;
    return { ...item, dashArray, dashOffset };
  });

  // Calculate pie chart angles
  let currentAngle = 0;
  const pieSegments = pieChartData.map(item => {
    const angle = (item.value / 100) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;
    return { ...item, startAngle, endAngle };
  });

  // Function to convert polar to cartesian coordinates
  const polarToCartesian = (centerX, centerY, radius, angleInDegrees) => {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180;
    return {
      x: centerX + (radius * Math.cos(angleInRadians)),
      y: centerY + (radius * Math.sin(angleInRadians))
    };
  };

  // Function to create pie segment path
  const describeArc = (x, y, radius, startAngle, endAngle) => {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    return [
      "M", x, y,
      "L", start.x, start.y,
      "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
      "Z"
    ].join(" ");
  };

  return (
    <div className="dashboard-layout">
      <Sidebar activePage={activePage} onNavigate={onNavigate} />
      
      <div className="main-content">
        <Navbar 
          onLogout={onLogout} 
          onNavigate={onNavigate} 
          userInfo={userInfo}
        />
        
        <div className="dashboard-container">
          <div className="dashboard-content">
            {/* Summary Cards Grid */}
            <div className="summary-grid">
              <div className="summary-card card-yellow">
                <div>
                  <p className="summary-card-value">90+</p>
                  <p className="summary-card-label">Pending Orders</p>
                </div>
                <div className="summary-card-icon">
                  <i className="fas fa-clock"></i>
                </div>
              </div>
              <div className="summary-card card-pink">
                <div>
                  <p className="summary-card-value">80</p>
                  <p className="summary-card-label">Unpaid</p>
                </div>
                <div className="summary-card-icon">
                  <i className="fas fa-dollar-sign"></i>
                </div>
              </div>
              <div className="summary-card card-indigo">
                <div>
                  <p className="summary-card-value">50</p>
                  <p className="summary-card-label">Paid</p>
                </div>
                <div className="summary-card-icon">
                  <i className="fas fa-check-circle"></i>
                </div>
              </div>
              <div className="summary-card card-blue">
                <div>
                  <p className="summary-card-value">100</p>
                  <p className="summary-card-label">Completed</p>
                </div>
                <div className="summary-card-icon">
                  <i className="fas fa-inbox"></i>
                </div>
              </div>
            </div>

            {/* Statistics Card - 2 columns × 3 rows layout */}
            <div className="stats-main-card">
              <h2 className="statistics-header">Statistics</h2>
              
              {/* 2 Columns × 3 Rows Grid */}
              <div className="stats-grid-2x3">
                {/* Row 1: Column 1 - Stats Card */}
                <div className="stats-card stats-cell">
                  <div className="stats-card-header">
                    <h3>Mapping</h3>
                  </div>
                  <div className="stats-content">
                    <div className="stats-metrics">
                      <div className="metric-item">
                        <span className="metric-label">Order</span>
                        <span className="metric-value">125</span>
                      </div>
                      <div className="metric-item">
                        <span className="metric-label">Invoice</span>
                        <span className="metric-value">89</span>
                      </div>
                      <div className="metric-item">
                        <span className="metric-label">Products</span>
                        <span className="metric-value">2,450</span>
                      </div>
                      <div className="metric-item">
                        <span className="metric-label">Customers</span>
                        <span className="metric-value">1,287</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 1: Column 2 - Donut Chart */}
                <div className="chart-card stats-cell">
                  <div className="chart-header">
                    <span>Order Distribution</span>
                    <div className="chart-meta">
                      <span>Total: <strong>30,000</strong></span>
                      <span>Last 6 months</span>
                    </div>
                  </div>
                  <div className="chart-container">
                    <div className="donut-chart-container">
                      <div className="donut-chart-wrapper">
                        <svg viewBox="0 0 100 100" className="donut-chart-svg">
                          {/* Base Circle */}
                          <circle cx="50" cy="50" r="45" 
                                  fill="transparent" 
                                  stroke="#E5E7EB" 
                                  strokeWidth="10" />

                          {/* Segments */}
                          {donutSegments.map((segment, index) => (
                            <circle
                              key={index}
                              cx="50" cy="50" r="45"
                              fill="transparent"
                              stroke={segment.color}
                              strokeWidth="10"
                              strokeDasharray={segment.dashArray}
                              strokeDashoffset={segment.dashOffset}
                              transform="rotate(-90 50 50)"
                              strokeLinecap="round"
                            />
                          ))}
                        </svg>

                        {/* Center Text */}
                        <div className="donut-center-text">
                          <span className="total-orders-value">{totalOrders.toLocaleString()}</span>
                          <span className="total-orders-label">Total Orders</span>
                        </div>
                      </div>

                      {/* Legend */}
                      <div className="chart-legend">
                        {donutChartData.map((item, index) => (
                          <div key={index} className="legend-item">
                            <span 
                              className="legend-marker" 
                              style={{ backgroundColor: item.color }}
                            ></span>
                            <span className="legend-text">
                              {item.label} ({item.value.toLocaleString()})
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 2: Column 1 - Bar Chart */}
                <div className="chart-card stats-cell">
                  <div className="chart-header">
                    <span>Monthly Sales</span>
                    <div className="chart-meta">
                      <span>Orders: <strong>{barChartData.length}</strong></span>
                      <span>Total: <strong>105,700</strong></span>
                    </div>
                  </div>
                  <div className="chart-container">
                    <svg viewBox="0 0 100 100" className="bar-chart-svg">
                      {/* Grid lines */}
                      {[0, 25, 50, 75, 100].map((y, i) => (
                        <line
                          key={i}
                          x1="5"
                          y1={y}
                          x2="95"
                          y2={y}
                          stroke="#e5e7eb"
                          strokeWidth="0.5"
                          strokeDasharray="2,2"
                        />
                      ))}

                      {/* Bars */}
                      {barChartData.map((data, index) => {
                        const barWidth = 12;
                        const spacing = 4;
                        const x = 10 + index * (barWidth + spacing);
                        const height = (data.sales / maxBarValue) * 70;
                        const y = 95 - height;
                        
                        return (
                          <g key={index}>
                            <rect
                              x={x}
                              y={y}
                              width={barWidth}
                              height={height}
                              fill={data.category === 'Category A' ? '#6ea6ff' : '#fc9e5b'}
                              rx="3"
                            />
                            
                            {/* Value on top of bar */}
                            <text
                              x={x + barWidth / 2}
                              y={y - 3}
                              textAnchor="middle"
                              fill="#374151"
                              fontSize="4"
                              fontWeight="500"
                            >
                              {`$${(data.sales / 1000).toFixed(1)}k`}
                            </text>
                            
                            {/* Month label */}
                            <text
                              x={x + barWidth / 2}
                              y="98"
                              textAnchor="middle"
                              fill="#6b7280"
                              fontSize="3.5"
                            >
                              {data.month}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>

                {/* Row 2: Column 2 - Line Chart */}
                <div className="chart-card stats-cell">
                  <div className="chart-header">
                    <span>Revenue Trend</span>
                    <div className="chart-meta">
                      <span>Orders: <strong>{lineChartData.length}</strong></span>
                      <span>Growth: <strong>+64.3%</strong></span>
                    </div>
                  </div>
                  <div className="chart-container">
                    <svg viewBox="0 0 100 100" className="line-chart-svg">
                      {/* Grid lines */}
                      {[0, 25, 50, 75, 100].map((y, i) => (
                        <line
                          key={i}
                          x1="5"
                          y1={y}
                          x2="95"
                          y2={y}
                          stroke="#e5e7eb"
                          strokeWidth="0.5"
                          strokeDasharray="2,2"
                        />
                      ))}

                      {/* Area under line */}
                      <path
                        d={`
                          M 10,${100 - (lineChartData[0].revenue / maxLineValue) * 85}
                          ${lineChartData.slice(1).map((data, i) => 
                            `L ${10 + (i + 1) * 17},${100 - (data.revenue / maxLineValue) * 85}`
                          ).join(' ')}
                          L ${10 + (lineChartData.length - 1) * 17},100
                          L 10,100 Z
                        `}
                        fill="rgba(59, 130, 246, 0.1)"
                      />

                      {/* Line */}
                      <path
                        d={`
                          M 10,${100 - (lineChartData[0].revenue / maxLineValue) * 85}
                          ${lineChartData.slice(1).map((data, i) => 
                            `L ${10 + (i + 1) * 17},${100 - (data.revenue / maxLineValue) * 85}`
                          ).join(' ')}
                        `}
                        fill="none"
                        stroke="#6ea6ff"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Data points */}
                      {lineChartData.map((data, index) => {
                        const x = 10 + index * 17;
                        const y = 100 - (data.revenue / maxLineValue) * 85;
                        
                        return (
                          <g key={index}>
                            <circle
                              cx={x}
                              cy={y}
                              r="2.5"
                              fill="#ffffff"
                              stroke="#6ea6ff"
                              strokeWidth="1.5"
                            />
                            
                            {/* Value on hover (shown as tooltip) */}
                            <text
                              x={x}
                              y={y - 6}
                              textAnchor="middle"
                              fill="#374151"
                              fontSize="3.5"
                              fontWeight="500"
                            >
                              {`$${(data.revenue / 1000).toFixed(0)}k`}
                            </text>
                            
                            {/* Month label */}
                            <text
                              x={x}
                              y="98"
                              textAnchor="middle"
                              fill="#6b7280"
                              fontSize="3.5"
                            >
                              {data.month}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>

                {/* Row 3: Column 1 - Growth Line Chart */}
                <div className="chart-card stats-cell">
                  <div className="chart-header">
                    <span>Growth Analysis</span>
                    <div className="chart-meta">
                      <span>Orders: <strong>24</strong></span>
                      <span>Avg Growth: <strong>+12.5%</strong></span>
                    </div>
                  </div>
                  <div className="chart-container">
                    <svg viewBox="0 0 100 100" className="growth-chart-svg">
                      {/* Grid lines */}
                      {[0, 25, 50, 75, 100].map((y, i) => (
                        <line
                          key={i}
                          x1="5"
                          y1={y}
                          x2="95"
                          y2={y}
                          stroke="#e5e7eb"
                          strokeWidth="0.5"
                          strokeDasharray="2,2"
                        />
                      ))}

                      {/* Data points for growth chart */}
                      {[30, 45, 60, 75, 40, 85].map((value, index) => {
                        const x = 10 + index * 17;
                        const y = 100 - value;
                        
                        return (
                          <g key={index}>
                            <circle
                              cx={x}
                              cy={y}
                              r="2.5"
                              fill="#ffffff"
                              stroke="#fc9e5b"
                              strokeWidth="1.5"
                            />
                            
                            {/* Value */}
                            <text
                              x={x}
                              y={y - 6}
                              textAnchor="middle"
                              fill="#374151"
                              fontSize="3.5"
                              fontWeight="500"
                            >
                              {`${value}%`}
                            </text>
                          </g>
                        );
                      })}

                      {/* Growth line */}
                      <path
                        d="M10,70 L27,55 L44,40 L61,25 L78,60 L95,15"
                        fill="none"
                        stroke="#fc9e5b"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeDasharray="4,3"
                      />
                    </svg>
                  </div>
                </div>

                {/* Row 3: Column 2 - Pie Chart */}
                <div className="chart-card stats-cell">
                  <div className="chart-header">
                    <span>Customer Distribution</span>
                    <div className="chart-meta">
                      <span>Total: <strong>100%</strong></span>
                      <span>Regions: <strong>5</strong></span>
                    </div>
                  </div>
                  <div className="chart-container">
                    <div className="pie-chart-container">
                      <svg viewBox="0 0 100 100" className="pie-chart-svg">
                        {/* Pie segments */}
                        {pieSegments.map((segment, index) => (
                          <path
                            key={index}
                            d={describeArc(50, 50, 45, segment.startAngle, segment.endAngle)}
                            fill={segment.color}
                          />
                        ))}
                        
                        {/* Center circle */}
                        <circle cx="50" cy="50" r="20" fill="#ffffff" />
                        
                        {/* Center text */}
                        <text
                          x="50"
                          y="50"
                          textAnchor="middle"
                          dy=".3em"
                          fill="#1f2937"
                          fontSize="6"
                          fontWeight="600"
                        >
                          {pieSegments.reduce((sum, s) => sum + s.value, 0)}%
                        </text>
                      </svg>
                      
                      {/* Legend */}
                      <div className="chart-legend">
                        {pieChartData.map((item, index) => (
                          <div key={index} className="legend-item">
                            <span 
                              className="legend-marker" 
                              style={{ backgroundColor: item.color }}
                            ></span>
                            <span className="legend-text">
                              {item.label} ({item.value}%)
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;