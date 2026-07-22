import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
  } from "recharts";
  
  function Analytics() {
    const reportData = [
      { month: "Jan", reports: 12 },
      { month: "Feb", reports: 20 },
      { month: "Mar", reports: 18 },
      { month: "Apr", reports: 25 },
      { month: "May", reports: 30 },
      { month: "Jun", reports: 22 },
    ];
  
    const incidentData = [
      { name: "Harassment", value: 45 },
      { name: "Stalking", value: 20 },
      { name: "Assault", value: 15 },
      { name: "Unsafe Area", value: 20 },
    ];
  
    const COLORS = [
      "#06b6d4",
      "#f59e0b",
      "#ef4444",
      "#10b981",
    ];
  
    return (
      <div className="analytics-container">
  
        <div className="chart-card">
  
          <h2>Monthly Reports</h2>
  
          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart data={reportData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="reports"
                fill="#06b6d4"
              />
            </BarChart>
          </ResponsiveContainer>
  
        </div>
  
        <div className="chart-card">
  
          <h2>Incident Distribution</h2>
  
          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>
  
              <Pie
                data={incidentData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
              >
                {incidentData.map(
                  (entry, index) => (
                    <Cell
                      key={index}
                      fill={
                        COLORS[index]
                      }
                    />
                  )
                )}
              </Pie>
  
              <Tooltip />
  
            </PieChart>
          </ResponsiveContainer>
  
        </div>
  
      </div>
    );
  }
  
  export default Analytics;