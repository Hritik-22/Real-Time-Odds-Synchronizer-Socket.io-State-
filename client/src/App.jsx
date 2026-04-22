import { useEffect, useState } from "react";
import { socket } from "./socket";

function App() {
  const [odds, setOdds] = useState(null);
  const [prevOdds, setPrevOdds] = useState(null);
  const [flash, setFlash] = useState("");

  useEffect(() => {
    const handleOddsUpdate = (newOdds) => {
      setPrevOdds((prev) => {
        if (prev !== null) {
          if (newOdds > prev) setFlash("green");
          else if (newOdds < prev) setFlash("red");
        }
        return newOdds;
      });

      setOdds(newOdds);
      setTimeout(() => setFlash(""), 500);
    };

    socket.on("oddsUpdate", handleOddsUpdate);

    // ✅ cleanup (VERY IMPORTANT)
    return () => {
      socket.off("oddsUpdate", handleOddsUpdate);
    };
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>📊 Real-Time Odds</h1>

      <div
        style={{
          fontSize: "48px",
          padding: "20px",
          marginTop: "20px",
          borderRadius: "10px",
          transition: "all 0.3s ease",
          backgroundColor:
            flash === "green"
              ? "#8eff8e"
              : flash === "red"
              ? "#ff7171"
              : "#f5f5f5",
        }}
      >
        {odds !== null ? odds : "Loading..."}
      </div>
    </div>
  );
}

export default App;