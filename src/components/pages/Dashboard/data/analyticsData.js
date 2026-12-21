export const analyticsData = {
  '7days': {
    cards: [
      { id: 1, title: 'Total Revenue', value: '$12,450', change: '+8.2%', isPositive: true , option:"vs. last week", },
      { id: 2, title: 'Total Orders', value: '310', change: '+4.1%', isPositive: true , option:"vs. last week", },
      { id: 3, title: 'Conversion Rate', value: '3.1%', change: '+0.5%', isPositive: true , option:"vs. last week", },
      { id: 4, title: 'Avg. Order Value', value: '$40.16', change: '+3.8%', isPositive: true , option:"vs. last week", },
    ],
    chart: [
      { month: 'Mon', revenue: 1600, orders: 38 },
      { month: 'Tue', revenue: 2100, orders: 48 },
      { month: 'Wed', revenue: 1850, orders: 42 },
      { month: 'Thu', revenue: 2400, orders: 55 },
      { month: 'Fri', revenue: 2200, orders: 50 },
      { month: 'Sat', revenue: 2900, orders: 67 },
      { month: 'Sun', revenue: 1700, orders: 40 },
    ],
  },

  '30days': {
    cards: [
      { id: 1, title: 'Total Revenue', value: '$48,250', change: '+12.5%', isPositive: true , option:"vs. last month", },
      { id: 2, title: 'Total Orders', value: '1,284', change: '+8.2%', isPositive: true , option:"vs. last month", },
      { id: 3, title: 'Conversion Rate', value: '3.42%', change: '-0.4%', isPositive: false , option:"vs. last month", },
      { id: 4, title: 'Avg. Order Value', value: '$37.58', change: '+4.1%', isPositive: true , option:"vs. last month", },
    ],
    chart: [
      { month: 'Week 1', revenue: 10500, orders: 280 },
      { month: 'Week 2', revenue: 12100, orders: 310 },
      { month: 'Week 3', revenue: 11400, orders: 295 },
      { month: 'Week 4', revenue: 14250, orders: 395 },
    ],
  },

  '90days': {
    cards: [
      { id: 1, title: 'Total Revenue', value: '$138,600', change: '+15.8%', isPositive: true , option:"vs. last 3 months", },
      { id: 2, title: 'Total Orders', value: '3,840', change: '+11.2%', isPositive: true , option:"vs. last 3 months", },
      { id: 3, title: 'Conversion Rate', value: '3.65%', change: '+0.8%', isPositive: true , option:"vs. last 3 months", },
      { id: 4, title: 'Avg. Order Value', value: '$36.10', change: '+2.4%', isPositive: true , option:"vs. last 3 months", },
    ],
    chart: [
      { month: 'Month 1', revenue: 42000, orders: 1180 },
      { month: 'Month 2', revenue: 46500, orders: 1290 },
      { month: 'Month 3', revenue: 50100, orders: 1370 },
    ],
  },

  'year': {
    cards: [
      { id: 1, title: 'Total Revenue', value: '$540,000', change: '+24.6%', isPositive: true , option:"vs. last year", },
      { id: 2, title: 'Total Orders', value: '14,800', change: '+18.5%', isPositive: true , option:"vs. last year", },
      { id: 3, title: 'Conversion Rate', value: '4.10%', change: '+1.9%', isPositive: true , option:"vs. last year", },
      { id: 4, title: 'Avg. Order Value', value: '$36.48', change: '+5.2%', isPositive: true , option:"vs. last year", },
    ],
    chart: [
      { month: 'Jan', revenue: 38000, orders: 1100 },
      { month: 'Feb', revenue: 41000, orders: 1180 },
      { month: 'Mar', revenue: 45000, orders: 1250 },
      { month: 'Apr', revenue: 43000, orders: 1200 },
      { month: 'May', revenue: 49000, orders: 1360 },
      { month: 'Jun', revenue: 47000, orders: 1310 },
      { month: 'Jul', revenue: 52000, orders: 1450 },
      { month: 'Aug', revenue: 58000, orders: 1600 },
    ],
  },
};
