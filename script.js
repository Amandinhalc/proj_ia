const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Normalmente, quantos litros de sangue uma pessoa tem? Em média, quantos são retirados numa doação de sangue?",
        alternativas: [
            {
                texto: "Tem entre 2 a 4 litros. São retirados 450 mililitros",
                afirmacao: "Incorreta. "
            },
            {
                texto: "Tem entre 4 a 6 litros. São retirados 450 mililitros",
                afirmacao: "Correta."
            }
        ]
    },
    {
        enunciado: "Quais o menor e o maior país do mundo?",
        alternativas: [
            {
                texto: "Vaticano e Rússia",
                afirmacao: "correta,"
            },
            {
                texto: "Malta e Estados Unidos",
                afirmacao: "incorreta,"
            }
        ]
    },
    {
        enunciado: "Qual o livro mais vendido no mundo a seguir à Bíblia?",
        alternativas: [
            {
                texto: "Dom Quixote.",
                afirmacao: "correta,"
            },
            {
                texto: "O Pequeno Príncipe.",
                afirmacao: "incorreta,"
            }
        ]
    },
    {
        enunciado: "Quais os principais autores do Barroco no Brasil?",
        alternativas: [
            {
                texto: "Miguel de Cervantes, Gregório de Matos e Danthe Alighieri.",
                afirmacao: "incorreta e"
            },
            {
                texto: "Gregório de Matos, Bento Teixeira e Manuel Botelho de Oliveira.",
                afirmacao: "correta e"
            }
        ]
    },
    {
        enunciado: "Em que ordem surgiram os modelos atômicos? ",
        alternativas: [
            {
                texto: "Dalton, Thomson, Rutherford, Rutherford-Bohr.",
                afirmacao: "correta."
            },
            {
                texto: "Dalton, Thomson, Rutherford-Bohr, Rutherford.",
                afirmacao: "incorreta. "
            }
        ]
    },
];


let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Suas respostas estão...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();