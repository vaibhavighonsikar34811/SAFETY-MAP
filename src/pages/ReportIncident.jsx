import { useState } from "react";
import "./ReportIncident.css";
import { supabase } from "../supabase/client";

function ReportIncident() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState("");

  const getLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation(
          `${position.coords.latitude}, ${position.coords.longitude}`
        );
      },
      () => {
        alert("Please allow location access.");
      }
    );
  };

  const handleImage = (e) => {
    setImage(e.target.files[0]);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
  
    try {
      let latitude = null;
      let longitude = null;

    if (navigator.geolocation) {
      const position = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject);
     });

     latitude = position.coords.latitude;
     longitude = position.coords.longitude;
    }
    // Upload Image
    let imageUrl = null;

     if (image) {
     const fileName = `${Date.now()}-${image.name}`;

     const { error: uploadError } = await supabase.storage
      .from("incident-images")
      .upload(fileName, image);

     if (uploadError) throw uploadError;

     const { data } = supabase.storage
    .from("incident-images")
    .getPublicUrl(fileName);

    imageUrl = data.publicUrl;
   }
      
  
      const { error } = await supabase
        .from("incidents")
        .insert([
          
            {
              title,
              category,
              description,
              latitude,
              longitude,
              image_url: imageUrl,
              status: "Pending",
            },
        ]);
  
      if (error) throw error;
  
      alert("✅ Incident Report Submitted Successfully!");
  
      setTitle("");
      setCategory("");
      setDescription("");
      setImage(null);
      setLocation("");
  
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };
  

  return (
    <div className="report-page">

      <div className="report-card">

        <h1>🚨 Report Incident</h1>

        <p>
          Help make your community safer by reporting incidents.
        </p>

        <form onSubmit={handleSubmit}>

          <label>Incident Title</label>

          <input
            type="text"
            placeholder="Enter incident title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <label>Incident Category</label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select Category</option>
            <option>Harassment</option>
            <option>Theft</option>
            <option>Unsafe Area</option>
            <option>Stalking</option>
            <option>Medical Emergency</option>
            <option>Other</option>
          </select>

          <label>Description</label>

          <textarea
            rows="5"
            placeholder="Describe what happened..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />

          <label>Upload Image</label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
          />

          <button
            type="button"
            className="location-btn"
            onClick={getLocation}
          >
            📍 Get Current Location
          </button>

          {location && (
            <p className="location-text">
              <strong>Location:</strong> {location}
            </p>
          )}

          <button
            type="submit"
            className="submit-btn"
          >
            🚨 Submit Report
          </button>

        </form>

      </div>

    </div>
  );
}

export default ReportIncident;