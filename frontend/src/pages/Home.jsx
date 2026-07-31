import "../styles/home.css";
import AICore from "../components/AICore";

function Home() {
  return (
    <div className="home">

      <h1 className="title">
        Tindrus AI
      </h1>

      <AICore />

      <h2 className="version">
        v0.1 • Awakening
      </h2>

      <p className="subtitle">
        "Resan börjar"
      </p>

    </div>
  );
}

export default Home;