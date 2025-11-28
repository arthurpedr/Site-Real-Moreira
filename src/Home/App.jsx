import Footer from "../layout/footer.jsx";
import Header from "../layout/header.jsx";
import Sobre from "../Home/sections/sobre.jsx";
import Noticias from "./sections/noticias.jsx";
import Sup from "./subsection/sup.jsx";
import Patrocinio from "./sections/patrocinio.jsx";
import Sub from "./subsection/sub.jsx";
import Elenco from "./sections/elenco.jsx";

function App() {

  return (
    <main className='w-full h-screen flex flex-col'>
      <Header/>
      <Sobre/>
      <Noticias/>
      <Sup/>
      <Patrocinio/>
      <Sub/>
      <Elenco/>
      <Footer/>
    </main>
  )
}

export default App
