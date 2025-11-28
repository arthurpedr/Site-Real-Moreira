import Marque from "../../components/Logos.jsx";

function Patrocinio() {
  const logos = [
    "/Realmoreira.png",
    "/Realmoreira.png",
    "/Realmoreira.png",
    "/Realmoreira.png",
    "/Realmoreira.png",
    "/Realmoreira.png",
    "/Realmoreira.png",
    "/Realmoreira.png",
    "/Realmoreira.png",
    "/Realmoreira.png",
    "/Realmoreira.png",
    "/Realmoreira.png",
    "/Realmoreira.png",
  ];

  return (
    <div
    id="Patrocínio"
     className="flex flex-col justify-center items-center py-10 bg-yellow-300">

      {/* CONTAINER CENTRAL */}
      <div className="w-full max-w-7xl">

        {/* TÍTULO - alinhado à esquerda */}
        <div className="flex text-start py-5 px-4 md:px-0">
          <p className="text-2xl md:text-5xl font-bold text-gray-800">
            PATROCÍNIO
          </p>
        </div>

        {/* SLIDER CENTRALIZADO */}
        <div className="flex justify-center">
          <Marque logos={logos} />
        </div>

      </div>
    </div>
  );
}

export default Patrocinio;
