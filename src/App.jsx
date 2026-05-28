import React, { useState } from "react";
import "./App.css";

const albums = {
  "Yours Truly": ["Honeymoon Avenue", "Baby I", "Right There", "Tattooed Heart", "The Way"],
  "My Everything": ["Problem", "One Last Time", "Break Free", "Love Me Harder", "My Everything"],
  "Dangerous Woman": ["Moonlight", "Dangerous Woman", "Be Alright", "Into You", "Side to Side", "Touch It"],
  "Sweetener": ["Raindrops", "R.E.M", "God Is a Woman", "Breathin", "No Tears Left to Cry", "Get Well Soon"],
  "Thank U, Next": ["Imagine", "Needy", "NASA", "Ghostin", "7 Rings", "Thank U, Next"],
  "Positions": ["Shut Up", "34+35", "Just Like Magic", "Positions", "POV", "Test Drive"],
  "Eternal Sunshine": [
    "Intro (End of the World)",
    "Bye",
    "Don’t Wanna Break Up Again",
    "Eternal Sunshine",
    "Supernatural",
    "True Story",
    "The Boy Is Mine",
    "Yes, And?",
    "We Can’t Be Friends",
    "I Wish I Hated You",
    "Imperfect for You",
    "Ordinary Things"
  ]
};

function SongPicker({ label, value, setValue }) {
  const [album, setAlbum] = useState("");

  return (
    <div className="song-picker">
      <label>{label}</label>

      <select onChange={(e) => setAlbum(e.target.value)} value={album}>
        <option value="">Choose album</option>
        {Object.keys(albums).map((a) => (
          <option key={a} value={a}>{a}</option>
        ))}
      </select>

      <select
        disabled={!album}
        onChange={(e) => setValue(e.target.value)}
        value={value}
      >
        <option value="">Choose song</option>
        {album &&
          albums[album].map((song) => (
            <option key={song} value={song}>{song}</option>
          ))}
      </select>
    </div>
  );
}

export default function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [openingSong, setOpeningSong] = useState("");
  const [guest, setGuest] = useState("");
  const [guestName, setGuestName] = useState("");
  const [surpriseSongs, setSurpriseSongs] = useState("");
  const [closingSong, setClosingSong] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    const prediction = {
      name,
      email,
      openingSong,
      guest,
      guestName,
      surpriseSongs,
      closingSong,
      score: "Locked until after June 6"
    };

    console.log("Saved prediction:", prediction);
    setSubmitted(true);
  }

  return (
    <div className="page">
      <div className="glow"></div>

      <main className="container">
        <section className="card">
          <div className="brand">☀ Brighter Days Inc.</div>
          <h1>Eternal Sunshine Tour Predictions</h1>
          <p className="subtitle">
            Predict the opening song, guest appearance, surprise songs, and closing song.
          </p>

          {submitted ? (
            <div className="success">
              <h2>Prediction locked ✨</h2>
              <p>Come back after the concert for the final results.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="row">
                <input
                  required
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <input
                  required
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <SongPicker
                label="What do you think the opening song will be?"
                value={openingSong}
                setValue={setOpeningSong}
              />

              <div className="question">
                <label>Do you think she will have a guest appearance?</label>
                <div className="buttons">
                  <button type="button" onClick={() => setGuest("Yes")} className={guest === "Yes" ? "active" : ""}>Yes</button>
                  <button type="button" onClick={() => setGuest("No")} className={guest === "No" ? "active" : ""}>No</button>
                </div>

                {guest === "Yes" && (
                  <input
                    placeholder="Who do you think it will be?"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                  />
                )}
              </div>

              <div className="question">
                <label>Do you think there will be surprise songs?</label>
                <div className="buttons">
                  <button type="button" onClick={() => setSurpriseSongs("Yes")} className={surpriseSongs === "Yes" ? "active" : ""}>Yes</button>
                  <button type="button" onClick={() => setSurpriseSongs("No")} className={surpriseSongs === "No" ? "active" : ""}>No</button>
                </div>
              </div>

              <SongPicker
                label="What do you think the closing song will be?"
                value={closingSong}
                setValue={setClosingSong}
              />

              <button className="submit">Lock in my predictions</button>
            </form>
          )}
        </section>

        <section className="scoreboard">
          <h2>🏆 Scoreboard</h2>
          <p>Scores unlock after June 6.</p>

          <div className="score-row">
            <span>1. Coming soon</span>
            <strong>—</strong>
          </div>

          <div className="score-row">
            <span>2. Results pending</span>
            <strong>—</strong>
          </div>

          <div className="score-row">
            <span>3. Predictions open</span>
            <strong>—</strong>
          </div>

          <div className="note">
            AI guest-name grouping and email score sending will be added later with a backend.
          </div>
        </section>
      </main>
    </div>
  );
}