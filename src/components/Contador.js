import React, { useState } from 'react';



function Contador() {

const [contador, setContador] = useState(0);

function aumentarComClique(){

    setContador(contador + 1)
}

function zerarComClique(){

    setContador(0)
}

return (
   <div>
       <h1>Esse é um simples contador de cliques</h1>
       <div className='vitrine'>
         <p id="texto-contador" >Você deu {contador} clique{contador !==1 && "s"}.</p>
         <button className="btn-clique" onClick={aumentarComClique}>Clique aqui!</button>
         <button className='btn-zerar' onClick={zerarComClique}>Zerar contador</button>
       </div>
       <p>Clique o quanto quiser!!</p>
   </div>

)


}

export default Contador;