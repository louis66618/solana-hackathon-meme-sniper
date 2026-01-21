/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/frontend/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 风险等级颜色 / Risk level colors
        'risk-high': '#ef4444',    // 红色 / Red
        'risk-medium': '#eab308',  // 黄色 / Yellow
        'risk-low': '#22c55e',     // 绿色 / Green
        'discovery': '#f97316',    // 橙色 / Orange
      },
    },
  },
  plugins: [],
};
