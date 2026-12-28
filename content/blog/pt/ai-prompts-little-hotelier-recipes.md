---
title: "Um dia na receção com IA e Little Hotelier: 25 prompts prontos a copiar"
seoTitle: "25 prompts de IA para gerir o Little Hotelier (2027)"
description: "Prompts de IA prontos a copiar para o Little Hotelier: chegadas, pagamentos, faturas e preços com Claude ou ChatGPT, e o que podem ou não alterar."
date: 2026-11-26
updated: 2026-12-28
category: ai
tags: [ia, prompts, mcp, claude, chatgpt, little hotelier, receção, operações, receita]
keywords: [prompts little hotelier, prompts ia receção hotel, prompts claude gestão hoteleira, prompts chatgpt hotel, exemplos prompts ia hotel, perguntas assistente ia little hotelier, prompts operações hotel mcp, gerir little hotelier com ia, prompts preços receita hotel ia]
feature: ai-assistant
demoPath: /chat
cover: /images/blog/demo/en/ai-chat-start.webp
coverAlt: "Ecrã inicial do assistente de IA no Hotelier Tools com perguntas sugeridas: preços atuais, reservas de hoje, reservas desta semana, procurar uma reserva e conversas que precisam de resposta"
faq:
  - q: "Estes prompts alteram alguma coisa no Little Hotelier?"
    a: "Não. Os 25 pedem informação, um rascunho ou uma proposta. No entanto, se der Acesso total à sua IA e lhe pedir uma alteração, a ferramenta executa-a assim que a IA a chama: fora do painel do Hotelier Tools não existe nenhum cartão de aprovação da nossa parte. Ligue-a em modo Só leitura e ela não poderá alterar nada."
  - q: "De que aplicação de IA preciso?"
    a: "De qualquer aplicação que permita adicionar um servidor MCP próprio e ligá-lo ao Hotelier Tools. Temos guias passo a passo para Claude e ChatGPT, e outro para Codex, Grok e Antigravity com base na respetiva documentação oficial. O que cada uma consegue fazer depende do plano que tiver com esse fornecedor."
  - q: "Porque é que a resposta não coincide com o painel?"
    a: "Quase sempre por causa das datas ou dos filtros. Peça à IA que lhe indique que datas e filtros utilizou e compare exatamente o mesmo no painel antes de confiar no número."
  - q: "A IA pode enviar uma fatura ou reembolsar dinheiro?"
    a: "Não a partir de uma IA externa como o Claude ou o ChatGPT. Emitir e reenviar faturas, reembolsar dinheiro, criar links de pagamento, responder a um hóspede a partir da caixa de entrada e submeter o relatório de ocupação do INE (para hotéis em Espanha) estão bloqueados por defeito. Essas ações são feitas por uma pessoa, no painel ou no Little Hotelier."
  - q: "A minha rececionista pode usar estes prompts?"
    a: "Por defeito, apenas o Proprietário, o Administrador e o Gestor podem ligar uma IA externa. A função de Receção não tem acesso à API. A IA nunca vê nem faz mais do que a pessoa que a ligou."
---

Se o seu hotel, casa de hóspedes ou alojamento local funciona com o Little Hotelier, pode perguntar ao Claude, ao ChatGPT ou a outra IA quem chega hoje, quem tem saldo por pagar e que fatura está bloqueada, e obter a resposta a partir dos seus próprios dados do Little Hotelier. Para isso, liga a IA ao Hotelier Tools — um painel independente para alojamentos que usam o Little Hotelier — e escreve frases como as desta página.

Eis um dia inteiro na receção, 25 prompts prontos a copiar e uma lista clara do que a IA pode e não pode alterar. Um «prompt» é a frase que lhe escreve. Não há mais mistério do que esse.

## O problema: a resposta existe, mas é preciso ir buscá-la

São oito da manhã, há duas pessoas ao balcão e alguém ao telefone quer saber se o quarto já está pronto. Está tudo no Little Hotelier. À mão, abre as chegadas do dia, entra em cada reserva e verifica o quarto, o saldo e os dados de faturação. Com três chegadas, resolve-se bem. Com catorze, faz-se à pressa.

Também poderia copiar a lista de chegadas para o ChatGPT todas as manhãs, mas assim passa a fazer de estagiário. Se ligar a IA, é ela que lê os dados e só tem de fazer as perguntas.

## Comece com Só leitura

Antes do primeiro prompt, precisa de ligar a sua IA. Siga o guia correspondente à que usa:

- [Ligar o Claude ao Little Hotelier](/blog/connect-claude-to-little-hotelier)
- [Ligar o ChatGPT ao Little Hotelier](/blog/connect-chatgpt-to-little-hotelier)
- [Ligar o Gemini, o Grok ou o Codex ao Little Hotelier](/blog/connect-gemini-grok-codex-to-little-hotelier)
- [Claude Code, Cursor e VS Code](/blog/little-hotelier-mcp-claude-code-cursor-vscode), se está à vontade no terminal

Ao iniciar sessão, todos o levam à mesma página do Hotelier Tools, **Autorizar acesso MCP**. É aí que decide (com uma chave de API, faz as mesmas escolhas quando a gera):

1. Em **O que pode fazer**, marque **Só leitura**. **Acesso total** vem marcado de início.
2. Em **Expira após**, escolha 30, 90, 180 ou 365 dias.
3. Carregue em **Permitir acesso**.

Com Só leitura, a IA vê o que a sua função vê e não altera nada. Os 25 prompts abaixo foram escritos para serem usados assim. Depois de passar algum tempo a confirmar as respostas, decida se precisa de mais. Esta escolha não pode ser editada mais tarde: para passar a Acesso total, tem de criar outra ligação e cortar a antiga em **API e MCP → Chaves de API** (`/developer/api-keys`) com **Revogar**.

A ligação de uma IA externa está em fase beta.

## Um dia na receção com a sua IA

Os nomes e valores dos exemplos são inventados.

### Manhã: as chegadas

::prompt{label="8:00"}
Usando o Hotelier Tools, percorre as chegadas de hoje. Diz-me primeiro quem não tem quarto atribuído, quem tem saldo por pagar e a quem falta algum dado para a fatura. Termina dizendo quantas chegadas estão totalmente em ordem.
::

Uma resposta útil tem um aspeto semelhante a este, numa casa de hóspedes imaginária com oito chegadas:

| O que falta | Quem | O que fazer |
|---|---|---|
| Quarto | Chloé Martin, 2 noites | Atribuir no Little Hotelier |
| Pagamento de 94 € | Andrés Molina, 1 noite | Cobrar à chegada |
| NIF da empresa (em Espanha) | Lucía Ferrer, 3 noites | Pedir no check-in |
| Nada | As outras 5 chegadas | Tomar o pequeno-almoço |

Três coisas por resolver em vez de oito reservas para abrir. Nas primeiras vezes, compare com **Listas do dia** (`/daily`).

### Meio-dia: saídas e faturas

::prompt{label="12:00"}
Quais das saídas de hoje têm saldo por pagar? E quais ainda não podem ser faturadas? Para cada uma, diz-me o dado exato que falta.
::

A IA diz-lhe o que falta. Não pode emitir a fatura: isso faz-se no Little Hotelier ou em **Transferir faturas** (`/invoices`).

Se a Lucía lhe entregar os dados da empresa, peça à IA para os comparar com o que já está registado:

::prompt{label="Dados da empresa"}
Para a reserva BDC-1234567890, compara os dados de faturação atuais com estes: Reformas Arce, S. L., NIF B00000000, calle del Ejemplo 5, 28000 Madrid. Escreve aqui o valor atual e o novo para cada campo. Não alteres nada.
::

Com Só leitura, a IA escreve-o no chat e cabe-lhe a si introduzir os dados na reserva. Com Acesso total, a IA pode introduzi-los quando lhe pedir.

### Tarde: mensagens e preços

::prompt{label="17:00"}
Que conversas com hóspedes estão por ler? Põe primeiro as de quem chega hoje ou amanhã. Resume cada uma numa linha e redige uma resposta curta no idioma do hóspede. Não envies nada.
::

Para isto precisa da sua caixa de correio ligada à **Caixa de entrada** (`/messaging`), que está em fase alfa. Reveja a resposta e envie-a a partir daí.

::prompt{label="Ao telefone"}
Quanto custa um quarto duplo para 2 pessoas no nosso site de 12 a 14 de fevereiro de 2027?
::

Este é o preço que um hóspede pagaria na sua página de reserva direta do Little Hotelier, pelo que precisa de a ter ativa. Se a IA não conseguir ler o preço, deve dizê-lo: não aceite um «mais ou menos».

### Noite: a passagem de turno

::prompt{label="22:00"}
Faz-me a passagem de turno em menos de 150 palavras: quem era esperado hoje e ainda não fez check-in, que quartos saem amanhã e quem chega amanhã com alguma pendência. Diz-me que datas verificaste.
::

A primeira parte é a mais valiosa. Um hóspede que já está a dormir no quarto 12, mas que segundo o Little Hotelier ainda não chegou, cria problemas no dia seguinte. Explicamo-lo em [o que acontece quando se esquece de fazer o check-in de um hóspede](/blog/forgotten-check-in-little-hotelier).

::screenshot{src="/images/blog/demo/en/ai-chat-arrivals-this-week.webp" alt="Assistente de IA no painel do Hotelier Tools com a pergunta «Que reservas chegam esta semana?» e uma lista de reservas com nome do hóspede, datas, estado e indicação de pago ou pendente" caption="Este é o Chat de IA do painel, com uma resposta preparada e dados de demonstração inventados. A sua IA externa irá mostrá-lo ao seu próprio estilo." path="/chat"}
::

## O que pode alterar e o que não pode

Isto aplica-se a uma IA externa: Claude, ChatGPT, Codex, Grok ou qualquer outra que utilize.

| | Com Só leitura | Com Acesso total |
|---|---|---|
| Ler reservas, saldos, faturas, preços e problemas | Sim | Sim |
| Escrever no chat o que alteraria numa reserva, com o valor atual e o novo | Sim, em texto | Sim |
| Adicionar notas internas a uma reserva | Não | Sim |
| Confirmar, fazer check-in ou check-out | Não | Sim |
| Adicionar empresa, NIF ou morada a uma reserva | Não | Sim |
| Criar uma reserva | Não | Sim |
| Escrever preços no Little Hotelier | Não | Sim |
| Fechar vendas num canal, com o channel manager ligado | Não | Sim |

**Bloqueado por defeito para qualquer IA externa:** reembolsar dinheiro, emitir ou reenviar uma fatura, criar um link de pagamento, responder a um hóspede a partir da caixa de entrada, submeter o relatório do INE (o inquérito oficial de ocupação, para hotéis em Espanha) e convidar alguém para a equipa.

**Faça sempre estas ações no Little Hotelier, porque não existe ferramenta criada para elas:** cancelar, marcar no-show, alterar datas, atribuir um quarto a uma reserva existente e alterar o e-mail ou o telefone do hóspede. Não confunda isso com um bloqueio: com Acesso total, a sua IA também vê ferramentas técnicas que não validam o que lhes envia. O bloqueio é o modo Só leitura.

::callout{type="warning" title="Com Acesso total, não perguntamos duas vezes"}
No **Chat de IA** do painel (beta), cada alteração aparece num cartão, **Confirmação necessária**, e aguarda até carregar em **Confirmar e executar**. Fora do painel esse cartão não existe: se a sua IA chamar uma ferramenta que escreve, ela executa-a. Mantenha ativa a aprovação da sua própria aplicação. E lembre-se de que algumas alterações acabam por enviar um e-mail ao hóspede mais tarde, como adicioná-lo à lista de espera ou à [fatura no check-out](/blog/send-invoice-to-guest-at-checkout).
::

Quer que altere definições, preços ou textos? Isso merece um guia próprio: [configurar o Little Hotelier com a sua IA](/blog/configure-little-hotelier-with-ai).

## Os 25 prompts, por tema

Um bom prompt diz três coisas: as datas, o que quer ver e o que não deve fazer. Por baixo de cada um está o que convém verificar. Alguns só respondem se usar essa parte do Hotelier Tools: preços da concorrência, faturas recebidas, verificações automáticas, relatórios, links de pagamento ou fecho de canais.

### Receção

1. **Chegadas com problemas.** «Lista as chegadas de amanhã. Para cada uma, diz-me se já tem quarto atribuído e se falta pagar alguma coisa. Põe os problemas primeiro.»
   *Verifique: se a data na resposta é a de amanhã.*

2. **Preparar o check-in.** «Que chegadas nos próximos 3 dias não têm quarto ou estão sem documento de identificação? Nome e data.»
   *Verifique: só sabe o que está registado na reserva.*

3. **Chegadas tardias.** «Quem chega depois das 20:00 hoje, segundo a hora que indicou? Uma linha por reserva.»
   *Verifique: se o hóspede não indicou hora, não aparece na lista.*

4. **Quem tem saldo por pagar.** «Que reservas com saída nos próximos 7 dias têm saldo por pagar? Soma o total.»
   *Verifique: é o saldo no Little Hotelier, não o do banco.*

5. **Um lembrete, sem enviar.** «Para as três reservas com maior saldo em falta, redige um lembrete cordial no idioma de cada hóspede. Não envies nada.»
   *Verifique: o valor e o nome antes de copiar.*

### Disponibilidade e vendas

6. **Datas livres.** «Mostra-me quantos quartos de cada tipo restam de 3 a 7 de março de 2027. Tipos de quarto nas linhas, noites nas colunas.»
   *Verifique: compare com o calendário do Little Hotelier.*

7. **Noites soltas.** «Que noites isoladas estão livres entre duas noites cheias nos próximos 30 dias? Por tipo de quarto.»
   *Verifique: consulte a estadia mínima antes de as abrir.*

8. **Canais fechados.** «Que canais têm vendas fechadas nos próximos 14 dias? Tipo de quarto, canal e noites.»
   *Verifique: é preciso ter o acesso ao channel manager ligado.*

### Preços e receita

9. **Comparar com a concorrência.** «Compara os nossos preços para as próximas 14 noites com os preços da concorrência que tens guardados. Diz-me também quando foi lido cada um.»
   *Verifique: não são preços em tempo real, apenas a última leitura.*

10. **Recomendações para rever.** «Mostra-me os preços recomendados para as próximas 14 noites com o motivo de cada alteração. Não apliques nada.»
    *Verifique: têm de ter sido calculados primeiro no painel.*

11. **A semana em resumo.** «Resume as estadias da semana passada por tipo de quarto: noites, receita de alojamento e média por noite.»
    *Verifique: precisa de carregar primeiro em **Começar a construir** em **Relatórios de gestão** (`/reporting`). Os valores ainda não foram validados face aos relatórios do Little Hotelier, por isso compare um tipo de quarto com a sua contabilidade.*

### Reservas

12. **Preparar uma alteração.** «Lê as notas da reserva BDC-1234567890 e escreve como ficariam se eu acrescentar: chega com um cão pequeno. Mostra-me o antes e o depois, e não alteres nada.»
    *Verifique: se é a reserva certa.*

13. **Encontrar alguém.** «Procura a reserva de Ana Pérez com chegada em fevereiro. Se houver mais do que uma, mostra-me todas com as respetivas datas.»
    *Verifique: identifique-a pelas datas, não apenas pelo nome.*

14. **Condições de cancelamento.** «Segundo os dados guardados do nosso alojamento, quais são as nossas condições de cancelamento? Cita-as palavra por palavra e diz-me se o campo está vazio.»
    *Verifique: são as condições gerais; uma tarifa específica pode ter outras.*

### Faturas e contabilidade

15. **Estadias sem fatura.** «Que estadias terminaram na semana passada e não têm fatura? O que falta a cada uma para poder ser emitida?»
    *Verifique: as reservas de OTAs aparecem na lista mesmo que já tenham fatura, assim como as faturadas à mão no Little Hotelier. Reveja cada uma antes de emitir seja o que for.*

16. **Resumo para o contabilista.** «Dá-me o número e o total das faturas do último trimestre, mês a mês.»
    *Verifique: conta as geradas com o Hotelier Tools, por data de check-out. Para o ZIP, veja [como transferir as faturas de um trimestre](/blog/download-all-little-hotelier-invoices).*

17. **Faturas de fornecedores.** «Quais das faturas de fornecedores deste mês estão à espera de revisão? Fornecedor, valor e data.»
    *Verifique: primeiro, qualquer uma com aviso de alteração de IBAN.*

### Correio e administração

18. **Correio do hotel.** «Mostra-me as mensagens que chegaram ao nosso endereço de faturas do Hotelier Tools nos últimos 3 dias, por remetente. Avisa-me se algum assunto mencionar alteração de conta bancária.»
    *Verifique: ligue ao fornecedor para o número de sempre.*

19. **Problemas em aberto.** «Que problemas das verificações automáticas continuam em aberto? Começa pelos mais recentes e diz-me o que falta em cada um.»
    *Verifique: só aparecem as verificações que tiver ativas.*

20. **Links de pagamento.** «Das chegadas de amanhã com saldo por pagar, quais já têm link de pagamento e quais não têm?»
    *Verifique: consulta reserva a reserva, por isso pergunte apenas por alguns dias. O link é criado por si; uma IA externa não o consegue criar.*

### Equipa e planeamento

21. **Passagem de turno.** «Escreve-me uma passagem de turno para hoje à noite: chegadas, saídas, problemas em aberto e saldos por pagar. No máximo 150 palavras.»
    *Verifique: dê uma vista de olhos ao painel antes de sair.*

22. **Lista de limpeza.** «Duas colunas: quartos com saída hoje e quartos com chegada amanhã.»
    *Verifique: os quartos mudam ao longo do dia.*

23. **Camas extra.** «Que chegadas nos próximos 7 dias precisam de cama extra ou berço?»
    *Verifique: confirme com o hóspede antes de a preparar.*

### Para poder confiar na resposta

24. **Pedir o método.** «Diz-me que ferramentas usaste, que datas e que filtros. Depois dá-me a resposta.»
    *Use sempre que envolver dinheiro.*

25. **Pedir as dúvidas.** «Que parte desta resposta não é certa? Que informação não conseguiste encontrar?»
    *Use quando um número parecer demasiado redondo.*

## Limites que convém conhecer

- **A IA pode enganar-se.** Confirme tudo o que estiver prestes a cobrar, faturar ou enviar como resposta.
- **Lê o que lá está.** Se faltar alguma coisa no Little Hotelier, a IA não sabe.
- **Os dados saem para a sua IA.** Nomes, datas e valores são transmitidos à empresa responsável pela IA que utiliza, e o hotel continua a ser responsável por eles. Peça apenas o necessário.
- **O seu plano de IA conta.** No ChatGPT, por exemplo, o que consegue fazer depende do plano que tiver.

::callout{type="info" title="Ferramenta independente"}
O Hotelier Tools não está associado ao Little Hotelier, à SiteMinder nem a nenhuma das empresas de IA mencionadas, nem tem o aval de qualquer delas. Liga-se através do início de sessão do Little Hotelier do próprio alojamento.
::

Pode começar a usar o Hotelier Tools **grátis, sem cartão**: [crie a sua conta](https://dashboard.hotelier.tools/register), ou veja primeiro a [demonstração aberta](https://demo.hotelier.tools), que não requer registo.

## Resumo

- Ligue a sua IA ao Hotelier Tools e marque **Só leitura**. Os 25 prompts foram escritos para isso.
- Comece com quatro perguntas por dia: chegadas, saídas, mensagens e passagem de turno.
- Escreva sempre as datas e peça-lhe que diga quais utilizou.
- Com **Acesso total**, uma alteração acontece assim que a IA a pede. Dinheiro, faturas e mensagens para hóspedes continuam a ser da sua responsabilidade.
- Não sabe se prefere MCP, a API ou o painel? Veja [as formas de controlar o Little Hotelier](/blog/ways-to-control-little-hotelier-with-ai-and-code).
