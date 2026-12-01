export default function Card(ca){
    return(

        <div className="card" style={{width:"200px"}}>
        <div className="card-body">
            <img src={ca.imagen} className="card-img" alt="..."></img>
            <h5 className="mt-2 mb-0">{ca.titulo}</h5>
            <p className="card-text fg-2">{ca.texto}</p>
        </div>
        </div>

    )
}