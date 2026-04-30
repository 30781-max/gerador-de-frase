//Frases famosas da Cultura Pop
let frases = [
    "Luke, eu sou seu Pai! - Star Wars",
    "Não sei, só que foi assim. - O Auto da Compadecida",
    "Eu voltarei - O Exterminador do Futuro",
    "Vingadores, Avante! - Vingadores Ultimato",
    "Dobby não tem mestre, Dobby é um elfo livre. - Harry Potter",
    "Eu sou a velocidade - The Flash",
    "Eu voe ser o rei dos piratas - One Piece",
    "Um ninja deve ver através da decepção - Kakashi (Naruto)",
    "Nada na vida pode ser obtido sem uma espécie de sacrificio - Full Metal Alquimist"
]

let cliques = 0;

function gerarFrases(){
    let indice = Math.floor(Math.random() * frases.length);

    let fraseEscolhida = frases[indice];

    cliques = cliques+1;

    document.getElementById("contador").innerText = "Frases geradas: "+cliques;
    document.getElementById("frase").innerText = fraseEscolhida;
}