# Forno Alto — plano de implementação

## Direção visual

**Movimento:** editorial de trattoria contemporânea, com calor de forno e composição assimétrica.

**Princípios:** contraste alto entre preto carvão e amarelo açafrão; hierarquia tipográfica forte; bastante respiro entre blocos; detalhes artesanais usados como textura, não como decoração excessiva.

**Filosofia de cor:** o preto carvão cria uma base sofisticada e noturna, enquanto o amarelo açafrão dá energia, apetite e um ponto de ação imediata. O creme permanece apenas como apoio de leitura, evocando papel e massa.

**Paradigma de layout:** sequência de faixas editoriais com colunas assimétricas, blocos alternados e seções em tela cheia; a navegação acompanha o ritmo de uma carta de restaurante.

**Elementos assinatura:** selo circular “massa viva”; mini marcador de seção em caixa alta; linhas finas e etiquetas de preço como se fossem anotações de cardápio.

**Interação:** CTAs de pedido permanecem visíveis e diretos; filtros do cardápio trocam os itens sem navegação; botões de adicionar dão feedback imediato e abrem a sacola.

**Animação:** entrada suave por opacidade e deslocamento curto, hover com elevação mínima nos cards, estados ativos com transições de 180–240ms; nada deve competir com o conteúdo.

**Tipografia:** Fraunces para títulos e destaques com personalidade editorial; DM Sans para corpo, navegação e preços, mantendo legibilidade em mobile.

**Essência de marca:** pizza artesanal de fermentação lenta para quem transforma uma refeição simples em um momento especial. Personalidade: calorosa, autoral, confiante.

**Tom de voz:** frases curtas, sensoriais e sem clichês genéricos. Exemplos: “Massa viva. Forno aceso.” e “Escolha seu ritual de hoje.”

**Marca:** wordmark “FORNO ALTO” em caixa alta com uma pequena chama geométrica substituindo o travessão visual entre as palavras.

**Cor proprietária:** tomate queimado `#F2C230`.

## Implementação

- React + TypeScript em `client/src/pages/Home.tsx`, com arrays locais para experiências e cardápio.
- CSS global em `client/src/index.css` com variáveis da marca, tipografia externa, responsividade e estados de interação.
- Imagem hero original em `client/public/hero-pizza.jpg`.
- Rota única `/` registrada em `public/manus-routes.json`.
- Site estático, sem autenticação, servidor ou banco; pedido simulado no front-end com contagem da sacola.
- Desenvolvimento pelo comando `pnpm dev:static` na porta 3000.
