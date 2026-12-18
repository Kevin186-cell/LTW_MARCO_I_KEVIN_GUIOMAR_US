# BODYGYM - Ginásio e Bem-Estar (Marco 2)

## 1. Identificação
* **Aluno:** Kevin Rock Miranda dos Santos Guiomar
* **Nome do Negócio:** BODYGYM
* **Tema:** Saúde, Desporto e Bem-Estar (Ginásio em Vila Cácia, Cabo Verde)

---

## 2. Melhorias Introduzidas no Marco 2

### 2.1. CSS e Design Responsivo (`css/style.css`)
* **Identidade visual consistente:** Aplicação de folha de estilos externa às quatro páginas (`index.html`, `sobre.html`, `servicos.html` e `contactos.html`), utilizando variáveis CSS (`:root`) com paleta de cores de alto contraste (`#d32f2f`, `#1a1a1a`, `#f4f4f4`, `#ffffff`).
* **Layout moderno com Flexbox e Grid:** Cabeçalho flexível, rodapé sempre no fundo do ecrã (`min-height: 100vh`), grelha adaptável de cartões (`.grelha-cartoes`) e layout em duas colunas na página de serviços (`.layout-servicos`).
* **Responsividade:** Media queries para tablet (`max-width: 768px`) e telemóvel (`max-width: 600px`), imagens fluidas (`max-width: 100%`) e tabelas com contentor responsivo (`.tabela-responsiva`) sem rolagem horizontal indesejada.
* **Acessibilidade:** Foco visível por teclado (`:focus-visible`), suporte a `prefers-reduced-motion` e mensagens de erro acessíveis com `aria-live="polite"`.

### 2.2. JavaScript, DOM e Validações (`js/script.js`)
* **Ligação externa com `defer`:** Carregamento não bloqueante do ficheiro `js/script.js` nas páginas interativas.
* **Simulador de Orçamento dinâmico:** Adição de linhas ao orçamento sem recarregar a página através de ouvinte `submit`, mantendo compras repetidas do mesmo serviço em linhas distintas.
* **Validação no cliente (Simulador):** Verifica a escolha do serviço e garante que a quantidade seja um número inteiro entre `1` e `20`. Recusa entradas inválidas antes de alterar o array `carrinho`, exibe mensagens junto aos campos, foca no primeiro campo inválido, limpa os erros após correção e preserva o orçamento existente.
* **Validação no cliente (Contactos):** Validação dos campos obrigatórios (`Nome`, `E-mail` e `Mensagem`) e do formato de endereço de e-mail na página `contactos.html`.

---

## 3. Localização do Simulador
O Simulador de Orçamento encontra-se integrado na página **`servicos.html`**, na secção **`#simulador`** (*"Simulador de Orçamento BODYGYM"*), logo abaixo das tabelas de mensalidades e horários das aulas de grupo.

---

## 4. Regras de Negócio
1. **Catálogo de Serviços (CVE):**
   * `C` — Treino Diário: **250 CVE**
   * `P` — Aula Avulsa: **150 CVE**
   * `D` — Avaliação Física: **600 CVE**
2. **Quantidade por linha:** Apenas são aceites números inteiros entre **1** e **20**, inclusive.
3. **Registo de linhas:** Cada submissão válida adiciona uma nova linha ao array `carrinho` e à lista no DOM; compras sucessivas do mesmo item aparecem em linhas distintas.
4. **Cálculo de Desconto:** É aplicado automaticamente **10% de desconto** sobre o total bruto sempre que o **Total Bruto for igual ou superior a 1.000 CVE** (`totalBruto >= 1000`). Caso contrário, o desconto é `0 CVE`.

---

## 5. Testes Efetuados

| Caso de Teste | Entrada / Ação | Resultado Esperado | Resultado Observado | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **T1 — Item abaixo do limite de desconto** | Selecionar `C` (Treino Diário - 250 CVE), quantidade `2` e submeter | Linha adicionada (`500 CVE`); Total Bruto: `500 CVE`, Desconto: `0 CVE`, Valor a Pagar: `500 CVE` | Linha adicionada; Total Bruto: `500 CVE`, Desconto: `0 CVE`, Valor a Pagar: `500 CVE` | Passou |
| **T2 — Patamar exato de 1.000 CVE** | Adicionar mais `2` unidades de `C` (250 CVE) ao orçamento anterior | Nova linha distinta; Total Bruto: `1000 CVE`, Desconto (10%): `100 CVE`, Valor a Pagar: `900 CVE` | Nova linha adicionada; Total Bruto: `1000 CVE`, Desconto: `100 CVE`, Valor a Pagar: `900 CVE` | Passou |
| **T3 — Item acima de 1.000 CVE** | Selecionar `D` (Avaliação Física - 600 CVE), quantidade `2` e submeter | Total Bruto: `1200 CVE`, Desconto (10%): `120 CVE`, Valor a Pagar: `1080 CVE` | Total Bruto: `1200 CVE`, Desconto: `120 CVE`, Valor a Pagar: `1080 CVE` | Passou |
| **T4 — Serviço não selecionado** | Deixar opção `-- Selecione um serviço --`, quantidade `1` e submeter | Bloquear envio, mostrar erro junto ao `<select>`, focar no campo e manter orçamento existente | Erro exibido junto ao `<select>`, foco aplicado e carrinho preservado | Passou |
| **T5 — Quantidade fora do intervalo (0 ou 25)** | Selecionar `P` (Aula Avulsa), quantidade `0` ou `25` e submeter | Bloquear envio, pedir número inteiro entre 1 e 20, focar no campo e manter orçamento | Erro exibido junto ao input de quantidade, foco aplicado e carrinho preservado | Passou |
| **T6 — Quantidade decimal ou vazia** | Selecionar `P` (Aula Avulsa), quantidade `2.5` ou campo vazio e submeter | Bloquear envio por não ser inteiro entre 1 e 20 e limpar erro após correção | Erro exibido e removido automaticamente ao corrigir para um inteiro válido | Passou |
| **T7 — Validação do formulário de contactos** | Submeter `contactos.html` com nome vazio ou e-mail inválido (`kevin@gmail`) | Bloquear envio, mostrar mensagens de erro junto aos campos inválidos e focar no primeiro | Mensagens exibidas junto aos campos e foco no primeiro campo inválido | Passou |

---

## 6. Declaração de uso de IA
- **Ferramenta(s) usada(s):** Assistente de Inteligência Artificial (Google).
- **Para que a usei:** Apoio na estruturação do layout responsivo em CSS (Flexbox, Grid, media queries e acessibilidade de foco), auxílio na lógica JavaScript (`js/script.js`) para manipulação do DOM, validações de formulários no cliente e organização da documentação de testes no `README.md`.
- **O que aceitei, alterei ou rejeitei:** Aceitei as estruturas base sugeridas para as media queries e funções auxiliares de validação no DOM, mas mantive a lógica desenvolvida na Ficha 5 e adaptei todos os textos, horários, serviços, códigos (`C`, `P`, `D`) e preços em CVE à realidade específica do ginásio BODYGYM em Vila Cácia.
- **Consigo explicar todo o código que entreguei:** sim
