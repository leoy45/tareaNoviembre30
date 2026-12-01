import Grillas from './componentes/grillas'
import Card from './componentes/Card'
import Navegador from './componentes/Navegador'

export default function Primero(){
    return(
        <Grillas 
        id="gril1" 
        navegador = {<Navegador/>}
        carta1 = {<Card id="c1" titulo = "BIENVENIDO A MI PAGINA DE NAVIDAD" imagen="images.jpeg" texto="Leoardo Daniel Soto Flores"/>} 
        carta2 ={<Card id="c2" titulo = "Buenos Deseos a Todxs" texto = "Feliz Navidad" imagen="2.jpeg"/>} 
        />
    )
        
}
