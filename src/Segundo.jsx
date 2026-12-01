import Grillas from './componentes/grillas'
import Card from './componentes/Card'
import Navegador from './componentes/Navegador'
import Carrusel from './componentes/Carrusel'

export default function Segundo(){
    return(
        <Grillas 
        id="gril1" 
        carta1 = {<Carrusel/>}
        carta2 ={<Card id="c2" titulo = "Buenos Deseos a Todxs" texto = "Feliz Navidad" imagen="2.jpeg"/>} 
        />
    )
        
}
