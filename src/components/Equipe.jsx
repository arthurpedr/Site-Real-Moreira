import { motion } from "framer-motion";

export default function CardsEquipe({ Foto, Nome, Cargo, Animated }) {

  const config = {
      initial:{ opacity: 0, y: 80 },
      whileInView:{ opacity: 1, y: 0 },
      transition:{ duration: 0.6, ease: "easeOut" },
      viewport:{ once: true, amount: 0.2 },
    }

  return (

    <motion.div 
    {...(Animated ? config : {})}

     className="text-white bg-[#17181A] w-[90vw] md:w-[340px] lg:w-[400px] h-[400px] flex flex-col border-2 border-[#fff176] rounded-[10px] overflow-hidden transition-transform duration-300 ease-in-out hover:shadow-lg shadow-black/50">
      {Foto && (
        <img
          className="w-full h-[80%] object-cover object-center"
          src={Foto}
          alt={Nome}
        />
      )}
      <div className="flex justify-center items-center w-full h-full px-4">
        <div className="flex flex-col justify-center items-center">
          <p className="font-bold text-[20px] md:text-[24px]">{Nome}</p>
          <p className="font-normal text-[16px]">{Cargo}</p>
        </div>
      </div>
    </motion.div>
  );
}
