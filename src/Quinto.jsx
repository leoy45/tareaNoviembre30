import Grillas from './componentes/grillas'
import Card from './componentes/Card'
import Navegador from './componentes/Navegador'
import Regalo from './componentes/Regalo'
import SixGrillas from './componentes/SixGrillas'
import Carrusel from './componentes/Carrusel'
export default function Quinto(){
    return(
        <Grillas 
        id="gril1" 
        navegador = {<Regalo/>}
        carta1 = {<Carrusel/>}
        carta2 ={<SixGrillas/>} 
        />
    )
        
}
