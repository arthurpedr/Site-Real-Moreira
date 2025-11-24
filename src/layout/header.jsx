import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll =
        window.pageYOffset || document.documentElement.scrollTop;

      if (currentScroll > 0) {
        headerRef.current.classList.add("scrolled");
      } else {
        headerRef.current.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Bloquear o scroll quando o menu estiver aberto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Faixa amarela acima do header */}
      <div className="fixed top-0 left-0 w-full h-1 z-60 bg-yellow-300"></div>
      <header
        ref={headerRef}
        id="main-header"
        className="fixed w-full h-[104px] flex justify-center bg-black/95 text-white top-0 left-0 font-bold z-50 transition-all duration-300 border-b-2"
      >
        <div className="flex max-lg:w-[90vw] w-7xl items-center justify-between py-4">
          {/* Logo */}
          <div className="w-15 md:w-20">
            <img src="./Realmoreira.png" alt="realmoreira" />
          </div>
          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center gap-8 text-x">
            <ul className="flex items-center gap-8">
              <li>
                <a className="underline-hover" href="#Sobre">
                  Sobre
                </a>
              </li>
              <li>
                <a className="underline-hover" href="#Notícias">
                  Notícias
                </a>
              </li>
               <li>
                <a className="underline-hover" href="#Patrocínio">
                  Patrocínio
                </a>
              </li>
              <li>
                <a className="underline-hover" href="#Elenco">
                  Elenco
                </a>
              </li>
              <li>
                <a className="px-4 py-2 border border-white rounded hover:bg-white hover:text-black transition-all duration-300" >
                  Loja
                </a>
              </li>
            </ul>
          </nav>
          {/* Botão Menu Mobile */}
          <button
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-label="Toggle Menu"
            className="md:hidden right-0 z-90"
          >
            {isOpen ? (
              <X size={28} />
            ) : (
              <Menu size={28} className="menuanimation" />
            )}
          </button>
        </div>
        {/* Menu Mobile */}
        {isOpen && (
          <nav className="md:hidden fixed top-0 left-0 w-full h-[400px] bg-white/5 dark:bg-[#0A0A0A]/90 backdrop-blur-lg z-50 flex flex-col items-center justify-center text-lg font-bold transition-all duration-300">
            <ul className="flex flex-col items-center justify-center gap-6">
              <li>
                <a
                  className="underline-hover"
                  onClick={toggleMenu}
                  href="#About"
                >
                  Sobre
                </a>
              </li>
              <li>
                <a
                  className="underline-hover"
                  onClick={toggleMenu}
                  href="#Serviços"
                >
                  Notícias
                </a>
              </li>
              <li>
                <a
                  className="underline-hover"
                  onClick={toggleMenu}
                  href="#Projetos"
                >
                  Patrocínio
                </a>
              </li>
              <li>
                <a
                  className="underline-hover"
                  onClick={toggleMenu}
                  href="#Contato"
                >
                  Elenco
                </a>
              </li>
              <li>
                <a
                  className="underline-hover"
                  onClick={toggleMenu}
                  href="#Contato"
                >
                  Loja
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>
      {/* Faixa amarela abaixo do header */}
      <div className={`fixed top-[100px] left-0 w-full h-1 bg-yellow-300 z-60 transition-opacity duration-0 ${isOpen ? 'opacity-0' : 'opacity-100'}`}></div>
    </>
  );
}

export default Header;