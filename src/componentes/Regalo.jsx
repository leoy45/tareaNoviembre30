import { useState } from 'react'

function Regalo() {
const [abierto, setAbierto] = useState(false)

return (
    <div style={{ textAlign: 'center'}}>
    <h2>{abierto ? 'Feliz Navidad!!!!' : 'Click para una feliz navidad :D'}</h2>
    
    

    <button onClick={() => setAbierto(!abierto)}>
        {abierto ? 'Volver' : 'Abrir regalo'}
    </button>
    </div>
)
}

export default Regalo