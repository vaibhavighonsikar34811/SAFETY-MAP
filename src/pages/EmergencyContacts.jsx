import "./EmergencyContacts.css";

function EmergencyContacts() {
  const contacts = [
    {
      name: "Police",
      number: "100",
      icon: "👮",
      color: "#2563eb",
    },
    {
      name: "Women Helpline",
      number: "1091",
      icon: "👩",
      color: "#ec4899",
    },
    {
      name: "Ambulance",
      number: "108",
      icon: "🚑",
      color: "#ef4444",
    },
    {
      name: "Fire Brigade",
      number: "101",
      icon: "🔥",
      color: "#f97316",
    },
  ];

  const callNumber = (number) => {
    window.location.href = `tel:${number}`;
  };

  return (
    <div className="contacts-page">

      <div className="contacts-header">
        <h1>📞 Emergency Contacts</h1>
        <p>Call emergency services instantly.</p>
      </div>

      <div className="contacts-grid">

        {contacts.map((contact, index) => (

          <div className="contact-card" key={index}>

            <div
              className="contact-icon"
              style={{ background: contact.color }}
            >
              {contact.icon}
            </div>

            <h2>{contact.name}</h2>

            <h3>{contact.number}</h3>

            <button
              className="call-btn"
              onClick={() => callNumber(contact.number)}
            >
              📞 Call Now
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default EmergencyContacts;