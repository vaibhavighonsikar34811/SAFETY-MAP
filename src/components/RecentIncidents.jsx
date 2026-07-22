function RecentIncidents() {

    const incidents = [
      "Harassment near Bus Stop",
      "Unsafe Area Reported",
      "Stalking Incident",
      "Emergency SOS Alert"
    ];
  
    return (
      <div className="glass-card">
  
        <h2>Recent Incidents</h2>
  
        {incidents.map((item,index)=>(
          <p key={index}>
            🚨 {item}
          </p>
        ))}
  
      </div>
    );
  }
  
  export default RecentIncidents;