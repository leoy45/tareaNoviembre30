import Card from "./Card"
import Navegador from "./Navegador"

export default function Grillas(gril){
    return(
        <>
        <div className="row" >
            <div style={{backgroundColor:"green", textAlign:"center"}} className="col">Principal</div>
        </div>
        <div className="row">
            <div style={{backgroundColor:"darkgreen", textAlign:"center"}} className="col">{gril.navegador}</div>
        </div>
        <div className="row" style={{textAlign:"center"} }>
            <div style={{background:"red", display:"flex",justifyContent:"center"}} className="col">{gril.carta1}</div>
            <div style={{backgroundColor: "darkred", display:"flex", justifyContent:"center"}} className="col">{gril.carta2}</div>
        </div>
        <div className="row">
            <div style={{ textAlign:"center", backgroundColor:"green"}} className="col">Leonardo Daniel Soto Flores</div>
        </div>
        </>
    )
}