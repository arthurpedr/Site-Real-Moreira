import Equipe from "../../components/Equipe.jsx";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

// IMPORTANTE
import "swiper/css";
import "swiper/css/autoplay";

function Elenco() {
  const equipe = [
    {
      Foto: "./Realmoreira.png",
      Nome: "Dr. Francisco Segundo",
      Cargo: "Coordenador",
    },
    {
      Foto: "./Realmoreira.png",
      Nome: "Dr. Segundo",
      Cargo: "Coordenador",
    },
    {
      Foto: "./Realmoreira.png",
      Nome: "Dr. S",
      Cargo: "Coordenador",
    },
    {
      Foto: "./Realmoreira.png",
      Nome: "Dr. Super",
      Cargo: "Coordenador",
    },
    {
      Foto: "./Realmoreira.png",
      Nome: "Dr. Superaaa",
      Cargo: "Coordenador",
    },
  ];

  return (
    <div
    id="Elenco"
     className="w-full h-full py-10">
      <div className="w-[90vw] lg:max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-4">
            <p className="text-lg md:text-5xl font-bold text-gray-800">
              CONHEÇA O ELENCO
            </p>
            <a className="flex justify-center items-center text-[10px] md:text-lg hover:text-black/70" href="#">
                Conferir elenco completo
                <img src="seta.svg" alt="seta" />
            </a>
        </div>
        <Swiper
          spaceBetween={20}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={true}
          modules={[Autoplay]}
          breakpoints={{
            300: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="w-full"
        >
          {equipe.map((membro, index) => (
            <SwiperSlide
              key={index}
              className="flex justify-center items-center"
            >
              <Equipe Animated={false} {...membro} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default Elenco;
