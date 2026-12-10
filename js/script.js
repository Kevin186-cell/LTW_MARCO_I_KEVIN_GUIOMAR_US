// =========================================================================
// 1 – FUNDAMENTOS E CONTROLO DE FLUXO
// =========================================================================

// Usei o const (valor fixo) e let (valor que pode ser alterado)
const precoTeste = 250;
let quantidadeTeste = 2;
const nomeTeste = "Treino Diário";
const subtotalTeste = precoTeste * quantidadeTeste;

// para interpolar variáveis no texto usei o Template string 
console.log(`Serviço: ${nomeTeste} | Quantidade: ${quantidadeTeste} | Subtotal: ${subtotalTeste} CVE`);

// Verificação de tipos de dados com typeof
console.log("Tipo de precoTeste:", typeof precoTeste);         // number
console.log("Tipo de nomeTeste:", typeof nomeTeste);           // string
console.log("Tipo de subtotalTeste:", typeof subtotalTeste);   // number

// Teste com condições para desconto de 10% a partir de 1000 CVE
function testarDescontoConsola(valor) {
    if (valor >= 1000) {
        console.log(`Valor ${valor} CVE -> Tem 10% de desconto (${valor * 0.10} CVE).`);
    } else {
        console.log(`Valor ${valor} CVE -> Sem desconto.`);
    }
}
testarDescontoConsola(999);
testarDescontoConsola(1000);
testarDescontoConsola(1001);


console.log('"3" === 3:', "3" === 3);               // false
console.log('Number("3") === 3:', Number("3") === 3); // true

// Switch para associar código ao nome do serviço
const codigoExemplo = "C";
let nomeServicoExemplo;

switch (codigoExemplo) {
    case "C":
        nomeServicoExemplo = "Treino Diário";
        break;
    case "P":
        nomeServicoExemplo = "Aula Avulsa";
        break;
    case "D":
        nomeServicoExemplo = "Avaliação Física";
        break;
    default:
        nomeServicoExemplo = "Código desconhecido";
}
console.log(`Código ${codigoExemplo} corresponde a: ${nomeServicoExemplo}`);

// Ciclo FOR (1 a 5 unidades do item C, saltando o 3 com continue e parando nos 1000 CVE com break)
console.log("--- Ciclo FOR (Item C = 250 CVE) ---");
for (let q = 1; q <= 5; q++) {
    if (q === 3) {
        continue; // Salta a iteração quando q é 3
    }
    const sub = 250 * q;
    console.log(`${q} unidade(s): ${sub} CVE`);
    if (sub >= 1000) {
        console.log("Atingiu 1.000 CVE! A parar o ciclo for.");
        break; // Interrompemos o ciclo imediatamente
    }
}

// Ciclo WHILE (usamos a mesma lógica do for acima)
console.log("--- Ciclo WHILE (Item C = 250 CVE) ---");
let qWhile = 1;
while (qWhile <= 5) {
    if (qWhile === 3) {
        qWhile++; // Incrementar antes do continue para não criar loop infinito!
        continue;
    }
    const subWhile = 250 * qWhile;
    console.log(`${qWhile} unidade(s): ${subWhile} CVE`);
    if (subWhile >= 1000) {
        console.log("Atingiu 1.000 CVE! A parar o ciclo while.");
        break;
    }
    qWhile++;
}


// =========================================================================
// 2 – FUNÇÕES, ARRAYS E OBJETOS
// =========================================================================


function subtotal(preco, quantidade) {
    const resultado = preco * quantidade; // 'resultado' é uma VARIÁVEL LOCAL
    return resultado;
}

// Função para calcular 10% de desconto se totalBruto >= 1000
function calcularDesconto(totalBruto) {
    if (totalBruto >= 1000) {
        return totalBruto * 0.10;
    }
    return 0;
}

// Duas chamadas com argumentos diferentes
console.log("Chamada 1 subtotal (2x 250):", subtotal(250, 2)); // 500
console.log("Chamada 2 subtotal (2x 600):", subtotal(600, 2)); // 1200
console.log("Desconto sobre 500:", calcularDesconto(500));     // 0    calculamos os descontos
console.log("Desconto sobre 1200:", calcularDesconto(1200));   // 120

// Array catálogo com 3 objetos
const catalogo = [
    { codigo: "C", nome: "Treino Diário", preco: 250 },
    { codigo: "P", nome: "Aula Avulsa", preco: 150 },
    { codigo: "D", nome: "Avaliação Física", preco: 600 }
];

// Consultar primeiro e último item por índice
console.log("Primeiro item do catálogo:", catalogo[0]);
console.log("Último item do catálogo:", catalogo[catalogo.length - 1]);

// testando o push() e pop()
const copiaCatalogo = [...catalogo];
console.log("Tamanho inicial da cópia (length):", copiaCatalogo.length); // 3

copiaCatalogo.push({ codigo: "X", nome: "Massagem Desportiva", preco: 800 });
console.log("Após push() - length:", copiaCatalogo.length); // 4

copiaCatalogo.pop();
console.log("Após pop() - length:", copiaCatalogo.length);  // 3

// Array carrinho iniciado vazio e fazendo os testes
let carrinho = [];

// Adicionando os itens de teste
carrinho.push({ nome: "Treino Diário", preco: 250, quantidade: 2 });
carrinho.push({ nome: "Avaliação Física", preco: 600, quantidade: 1 });

// uso para percorrer com for para somar subtotais e calcular desconto uma vez
let brutoTesteCarrinho = 0;
for (let i = 0; i < carrinho.length; i++) {
    brutoTesteCarrinho += subtotal(carrinho[i].preco, carrinho[i].quantidade);
}
const descontoTesteCarrinho = calcularDesconto(brutoTesteCarrinho);
const pagarTesteCarrinho = brutoTesteCarrinho - descontoTesteCarrinho;

console.log(`Teste Carrinho -> Bruto: ${brutoTesteCarrinho} CVE | Desconto: ${descontoTesteCarrinho} CVE | A pagar: ${pagarTesteCarrinho} CVE`);
// Resultado: 1100 CVE brutos, 110 CVE de desconto e 990 CVE a pagar.

carrinho[0].quantidade = 3; // Alteração
console.log("Consulta por notação de ponto:", carrinho[0].quantidade);
console.log("Consulta por parênteses retos:", carrinho[0]["quantidade"]);

// Método no objeto usando 'this'
carrinho[0].calcularLinha = function() {
    return this.preco * this.quantidade;
};
console.log("Método this.preco * this.quantidade:", carrinho[0].calcularLinha()); // 750
console.log("Função subtotal():", subtotal(carrinho[0].preco, carrinho[0].quantidade)); // 750 (Mesmo resultado)

// Limpar o carrinho de teste antes de iniciar o simulador visual da página
carrinho = [];


// =========================================================================
// 3 – DOM E EVENTOS (SIMULADOR INTERATIVO NA PÁGINA)
// =========================================================================

// Selecionamos os elementos HTML por ID
const formOrcamento = document.getElementById("form-orcamento");
const selectItem = document.getElementById("select-item");
const inputQuantidade = document.getElementById("input-quantidade");
const listaCarrinho = document.getElementById("lista-carrinho");
const elTotalBruto = document.getElementById("total-bruto");
const elTotalDesconto = document.getElementById("total-desconto");
const elValorPagar = document.getElementById("valor-pagar");

// Função para atualizar a interface (DOM) com os itens e totais
function mostrarCarrinho() {
    // 1. Esvaziar a lista visível
    listaCarrinho.innerHTML = "";

    let totalBruto = 0;

    for (let i = 0; i < carrinho.length; i++) {
        const item = carrinho[i];
        const subLinha = subtotal(item.preco, item.quantidade);
        totalBruto += subLinha;

        const li = document.createElement("li");
        li.textContent = `${item.nome} — ${item.quantidade}x (${item.preco} CVE) = ${subLinha} CVE`;
        listaCarrinho.append(li);
    }

    // 3. Calcular desconto e valor final
    const desconto = calcularDesconto(totalBruto);
    const valorFinal = totalBruto - desconto;

    // 4. Atualizar os três elementos de saída em CVE
    elTotalBruto.textContent = `${totalBruto} CVE`;
    elTotalDesconto.textContent = `${desconto} CVE`;
    elValorPagar.textContent = `${valorFinal} CVE`;
}

// Ouvinte único de 'submit' no formulário (funciona com clique no botão e tecla Enter)
formOrcamento.addEventListener("submit", function(evento) {
    // Impede o recarregamento da página ao submeter o formulário
    evento.preventDefault();

    const codigoEscolhido = selectItem.value;
    const quantidade = Number(inputQuantidade.value);

    // Validação simples para garantir quantidade válida
    if (quantidade <= 0 || isNaN(quantidade)) {
        alert("Por favor, insira uma quantidade válida (mínimo 1).");
        return;
    }

    // Procurar o item correspondente no array catalogo
    let itemEncontrado = null;
    for (let i = 0; i < catalogo.length; i++) {
        if (catalogo[i].codigo === codigoEscolhido) {
            itemEncontrado = catalogo[i];
            break;
        }
    }

    // Adicionar nova linha ao carrinho (compras repetidas ficam em linhas distintas)
    if (itemEncontrado) {
        carrinho.push({
            nome: itemEncontrado.nome,
            preco: itemEncontrado.preco,
            quantidade: quantidade
        });

        // Atualizar o ecrã e repor a quantidade para 1
        mostrarCarrinho();
        inputQuantidade.value = 1;
    }
});

// Chamar a função ao abrir a página para garantir o estado inicial zerado
mostrarCarrinho();
