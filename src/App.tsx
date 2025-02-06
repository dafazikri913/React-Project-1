import "./App.css";
import Navbar from "./Component/Navbar";

function App() {
  const name = "dafay";

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Konten Utama */}
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
        {/* Teks utama dengan stroke putih dan sedikit turun */}
        <h2 className="text-3xl font-bold text-cyan mt-10">
          Ini adalah {name}
        </h2>

        <h1 className="text-2xl font-bold mt-5">
          My Name Is Dafa Asrofil Zikri
        </h1>
        <br />

        <div className="flex flex-col items-center space-y-2 p-4 bg-white shadow-md rounded-lg text-black">
          <div className="text-purple-500 text-lg font-semibold">01</div>
          <div className="text-purple-500 text-lg font-semibold">02</div>
          <div className="text-purple-500 text-lg font-semibold">03</div>
        </div>

        <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-4 py-2 mt-4 rounded-[5px] shadow-lg hover:scale-105 transition">
          HELLO
        </button>
      </div>
    </>
  );
}

export default App;
