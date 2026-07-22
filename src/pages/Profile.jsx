import { useState } from "react";
import "./Profile.css";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [profileImage, setProfileImage] = useState(
    "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
  );

  const [user, setUser] = useState({
    name: "Vaibhavi Ghonsikar",
    email: "vaibhavi@gmail.com",
    phone: "+91 9876543210",
    location: "Pune, Maharashtra",
    emergency: "+91 9876543211",
  });

  const [formData, setFormData] = useState(user);

  const handleSave = () => {
    setUser(formData);
    alert("Profile Updated Successfully ✅");
    setIsEditing(false);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-card">

        <div className="profile-header">
          <img
            src={profileImage}
            alt="Profile"
            className="profile-image"
          />

          <label className="upload-btn">
            📷 Change Photo
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleImageChange}
            />
          </label>

          <h1>{user.name}</h1>
          <p>Women Safety App User</p>
        </div>

        <div className="info-grid">

          <div className="info-card">
            <h3>Email</h3>
            <p>{user.email}</p>
          </div>

          <div className="info-card">
            <h3>Phone</h3>
            <p>{user.phone}</p>
          </div>

          <div className="info-card">
            <h3>Location</h3>
            <p>{user.location}</p>
          </div>

          <div className="info-card">
            <h3>Emergency Contact</h3>
            <p>{user.emergency}</p>
          </div>

          <div className="info-card">
            <h3>Safety Score</h3>
            <p>92%</p>
          </div>

          <div className="info-card">
            <h3>Reports Submitted</h3>
            <p>12 Reports</p>
          </div>

        </div>

        <div className="button-group">

          <button
            className="edit-btn"
            onClick={() => setIsEditing(true)}
          >
            ✏️ Edit Profile
          </button>

          <button className="password-btn">
            🔒 Change Password
          </button>

          <button className="settings-btn">
            ⚙️ Settings
          </button>

          <button className="reports-btn">
            📋 My Reports
          </button>

          <button className="logout-btn">
            🚪 Logout
          </button>

          <button
            className="delete-btn"
            onClick={() => {
              const confirmDelete = window.confirm(
                "Are you sure you want to delete your account?"
              );

              if (confirmDelete) {
                alert("Account Deleted");
              }
            }}
          >
            🗑 Delete Account
          </button>

        </div>
      </div>

      {isEditing && (
        <div className="modal-overlay">
          <div className="modal">

            <h2>Edit Profile</h2>

            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
            />

            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  phone: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Location"
              value={formData.location}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  location: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Emergency Contact"
              value={formData.emergency}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  emergency: e.target.value,
                })
              }
            />

            <div className="modal-buttons">

              <button
                className="save-btn"
                onClick={handleSave}
              >
                Save Changes
              </button>

              <button
                className="cancel-btn"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>

            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;