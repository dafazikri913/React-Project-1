import Card from "./Card";

const Hero = () => {
  const name = "dafay";
  const numbers = ["01", "02", "03"];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-4">
      {/* Teks utama dengan stroke putih dan sedikit turun */}
      <h2 className="text-4xl font-bold text-cyan mt-10 [text-shadow:_0_2px_2px_rgb(0_0_0_/_40%)]">
        Ini adalah {name}
      </h2>

      <h1 className="text-3xl font-bold mt-4 [text-shadow:_0_2px_2px_rgb(0_0_0_/_40%)]">
        My Name Is Dafa Asrofil Zikri
      </h1>

      <div className="flex flex-col items-center space-y-2 p-6 mt-8 bg-white shadow-lg rounded-xl text-black">
        {numbers.map((number) => (
          <Card key={number} number={number} />
        ))}
      </div>

      <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 mt-8 rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 ease-in-out">
        HELLO
      </button>
    </div>
  );
};

export default Hero;
