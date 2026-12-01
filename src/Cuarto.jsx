import Grillas from './componentes/grillas'
import Card from './componentes/Card'
import Navegador from './componentes/Navegador'
import Regalo from './componentes/Regalo'
export default function Cuarto(){
    return(
        <Grillas 
        id="gril1" 
        carta1 = {<Regalo/>}
        carta2 ={<Card id="c2" titulo = "Buenos Deseos a Todxs" texto = "Feliz Navidad" imagen="2.jpeg"/>} 
        />
    )
        
}
