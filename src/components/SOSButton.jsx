import "./SOSButton.css";

function SOSButton() {

  const handleSOS = () => {

    const confirmSOS = window.confirm(
      "Do you want to send an SOS Alert?"
    );

    if (confirmSOS) {
      alert("🚨 SOS Alert Sent Successfully!");
    }
  };

  return (
    <div className="sos-container">

      <button
        className="sos-button"
        onClick={handleSOS}
      >
        SOS
      </button>

      <p className="sos-text">
        Tap only in case of emergency
      </p>

    </div>
  );
}

export default SOSButton;