import "./App.css";

function App() {
  return (
    <>
      <div className="hero">
        <img src="/public/logo.png" alt="logo" />
        <h1>Indovina il numero!</h1>
      </div>
      <div className="game_container">
        <div>
          <input
            className="input-styling"
            type="text"
            name="number"
            placeholder=""
          />
          <button>Prova</button>
        </div>
      </div>
    </>
  );
}

export default App;
