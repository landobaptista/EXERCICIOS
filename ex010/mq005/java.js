
function verificar (){

    if(lista.style.display=="block"){

        lista.style.display="none"
        menu.style.background="#ff00007e"
          menu.innerHTML ="<strong>MAIS</strong>"
        
    }
    else{

        lista.style.display ="block"
        menu.style.background="#33e51b83"
        menu.innerHTML ="<strong>MENOS</strong>"
    }

}