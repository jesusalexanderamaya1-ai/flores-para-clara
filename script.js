const mensaje =
`Esto lo hice para ti Clara

estas flores me recuerdan a tus ojitos bonitos ❤️`;

let i = 0;

function escribir(){

    if(i < mensaje.length){

        document.getElementById("text").innerHTML += mensaje.charAt(i);

        i++;

        setTimeout(escribir,70);

    }

}

setTimeout(escribir,3500);