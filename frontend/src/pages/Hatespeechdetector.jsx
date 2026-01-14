import React, { useState } from "react";

const HateSpeechDetector = () => {
  const [tweet, setTweet] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      const response = await fetch("http://127.0.0.1:3001/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ tweet }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      setPrediction(data.prediction);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "50px auto",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>Hate Speech Detector</h1>
      <form onSubmit={handleSubmit}>
        <textarea
          rows="6"
          cols="50"
          placeholder="Enter your tweet here..."
          value={tweet}
          onChange={(e) => setTweet(e.target.value)}
          required
          style={{
            padding: "10px",
            fontSize: "16px",
            border: "2px solid black",
            borderRadius: "5px",
            width: "100%",
            boxSizing: "border-box",
          }}
        />
        <br />
        <button
          type="submit"
          style={{
            marginTop: "15px",
            padding: "10px 30px",
            fontSize: "16px",
            border: "2px solid black",
            borderRadius: "5px",
            backgroundColor: "#000",
            color: "#fff",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = "#fff";
            e.target.style.color = "#000";
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = "#000";
            e.target.style.color = "#fff";
          }}
        >
          Predict
        </button>
      </form>

      {loading && <p style={{ marginTop: "20px" }}>Loading...</p>}
      {error && <p style={{ marginTop: "20px", color: "red" }}>Error: {error}</p>}
      {prediction !== null && !error && (
        <p
          style={{
            marginTop: "20px",
            fontSize: "18px",
            fontWeight: "bold",
            color: prediction === 1 ? "red" : "green",
          }}
        >
          Prediction: {prediction === 1 ? "Hate Speech 🚨" : "Not Hate Speech ✅"}
        </p>
      )}
    </div>
  );
};

export default HateSpeechDetector;
