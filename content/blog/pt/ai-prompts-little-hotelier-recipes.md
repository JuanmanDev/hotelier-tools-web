---
title: "Prompts que funcionam com os assistentes de IA do Little Hotelier: 25 receitas para a receção, as limpezas, a receita e a contabilidade"
seoTitle: "25 prompts de IA para a operação do Little Hotelier (2026)"
description: "25 prompts prontos a copiar para o Claude ou o ChatGPT com a Hotelier Tools: chegadas, pagamentos, disponibilidade, preços, faturas e correio."
date: 2026-11-26
category: ai
tags: [ia, prompts, mcp, claude, chatgpt, little hotelier, receção, operações, receita]
keywords: [prompts little hotelier, prompts ia receção hotel, prompts claude gestão hotel, prompts chatgpt hotel, exemplos prompts ia hotel, perguntas assistente ia little hotelier, prompts operações hotel mcp, prompts receita hotel ia]
feature: ai-assistant
demoPath: /chat
cover: /images/blog/demo/en/ai-chat-start.webp
coverAlt: "Ecrã inicial da conversa com o assistente de IA da Hotelier Tools com perguntas sugeridas sobre chegadas, pagamentos e disponibilidade"
faq:
  - q: "Estes prompts alteram alguma coisa no Little Hotelier?"
    a: "A maioria não. Pedem informação. Os prompts marcados como propostas pedem ao assistente que mostre primeiro uma alteração. Qualquer prompt que aplique uma alteração precisa da sua confirmação, e algumas ferramentas são executadas sem cartão fora do painel."
  - q: "Que aplicação de IA funciona melhor com estes prompts?"
    a: "Qualquer cliente MCP que liste as ferramentas da Hotelier Tools: Claude, ChatGPT, Cursor ou VS Code. Os resultados dependem das ferramentas que a sua chave permite, por isso verifique primeiro as permissões."
  - q: "Porque é que as minhas respostas diferem do painel?"
    a: "O assistente lê através de ferramentas com janelas de datas e filtros. Peça-lhe que indique as datas e os filtros que usou e compare a mesma janela no painel antes de confiar no número."
  - q: "Posso guardar estes prompts?"
    a: "Sim. Guarde na sua aplicação de IA os que usa com frequência e mantenha a redação que lhe deu uma resposta clara. Acrescente a janela de datas ao prompt, já que 'esta semana' pode significar coisas diferentes para ferramentas diferentes."
  - q: "Um hóspede deve alguma vez ver estes prompts?"
    a: "Não. São para a equipa. Um assistente virado para o hóspede precisa do seu próprio desenho, com menos ferramentas e limites claros. Veja os guias de WebMCP e REST para isso."
---

Um bom prompt para um assistente de hotel faz três coisas: indica a janela de datas, indica o resultado que quer e indica o que fazer se a resposta não for clara. As receitas abaixo seguem esse padrão. Cada uma diz que tipo de ferramenta usa e o que verificar antes de agir com base na resposta.

Ligue primeiro o seu assistente, com [o guia de configuração do MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Leia [a lista de ferramentas](/blog/hotelier-tools-mcp-tools-list) para ver o que cada tipo de ferramenta pode fazer.

## Receção

1. **Chegadas com problemas.** "Lista as chegadas de amanhã. Para cada uma, diz se tem quarto atribuído e se há algum pagamento pendente. Põe os problemas primeiro."
   *Ferramentas: leitura. Verificar: a janela de datas na resposta coincide com o painel.*

2. **Preparação do check-in.** "Que chegadas dos próximos 3 dias não têm quarto atribuído ou não têm documento de identificação? Indica o nome do hóspede e a data."
   *Ferramentas: leitura. Verificar: as verificações de documentos em falta dependem do que o registo de hóspedes contém.*

3. **Chegadas tardias.** "Quem faz check-in hoje depois das 20:00, com base nos dados da reserva? Resume os tipos de quarto numa linha para cada um."
   *Ferramentas: leitura. Verificar: as horas de chegada só valem o que a reserva contém.*

4. **Hóspedes que ainda devem dinheiro.** "Que reservas com check-out nos próximos 7 dias têm saldo por pagar? Soma o montante."
   *Ferramentas: leitura. Verificar: o total usa os montantes que o assistente consegue ver, não o seu banco.*

5. **Redigir um lembrete, não o enviar.** "Para as três reservas com saldo por pagar, redige um lembrete cortês em inglês. Não envies nada."
   *Ferramentas: só leitura. Verificar: envia-o você.*

## Disponibilidade e vendas

6. **Datas livres.** "Verifica a disponibilidade de cada tipo de quarto de 3 a 7 de março. Mostra uma tabela com os tipos de quarto nas linhas e as noites nas colunas."
   *Ferramentas: leitura (`check_availability`). Verificar: a tabela coincide com o calendário.*

7. **Noites soltas.** "Que noites isoladas dos próximos 30 dias estão livres em todos os tipos de quarto? São as lacunas a preencher com uma promoção."
   *Ferramentas: leitura. Verificar: as ofertas para preencher precisam de uma pessoa para definir preços.*

8. **Verificação de canais.** "Que canais estão atualmente parados para algum tipo de quarto? Indica o canal e as datas."
   *Ferramentas: leitura. Verificar: as alterações de stop-sell só acontecem no painel ou através de uma escrita aprovada.*

## Preços e receita

9. **Comparação de preços.** "Compara os nossos preços das próximas 14 noites com os preços dos concorrentes que tens. Diz-me onde somos mais baratos e onde somos mais caros, por noite."
   *Ferramentas: leitura. Verificar: os dados dos concorrentes têm a sua própria data de atualização.*

10. **Recomendações a rever.** "Mostra as recomendações de preços das próximas 14 noites, com o motivo e a variação esperada. Não apliques nada."
    *Ferramentas: leitura. Verificar: aplique no painel depois de ler os motivos.*

11. **Resumo semanal de receita.** "Resume as reservas da semana passada por tipo de quarto: número de noites, montante total e média por noite. Assinala o que for invulgar."
    *Ferramentas: leitura. Verificar: confirme o total com a sua contabilidade para um tipo de quarto.*

## Reservas

12. **Alteração proposta.** "Para a reserva 1234, propõe passar o check-out para o dia 9. Mostra o antes e o depois e não apliques ainda."
    *Ferramentas: leitura e proposta (`propose_reservation_changes`). Verificar: leia a proposta linha a linha.*

13. **Encontrar uma reserva.** "Encontra a reserva de uma hóspede chamada Ana Pérez com chegada em fevereiro. Se houver várias, lista-as com as datas."
    *Ferramentas: leitura. Verificar: confirme pelas datas, não só pelos nomes.*

14. **Regras de cancelamento.** "Qual é a política de cancelamento da reserva 1234 e quando termina a janela de cancelamento gratuito?"
    *Ferramentas: leitura (`get_cancellation_policy`). Verificar: só cite a política ao hóspede depois de a ler.*

## Faturas e contabilidade

15. **Faturas em falta.** "Que estadias fizeram check-out na semana passada e ainda não têm fatura? Porque é que cada uma ainda não pode ser faturada?"
    *Ferramentas: leitura. Verificar: o motivo mostrado é a primeira coisa a corrigir.*

16. **Resumo do trimestre para o contabilista.** "Lista as faturas emitidas no último trimestre por mês, com a contagem e o total. Não incluas rascunhos."
    *Ferramentas: leitura. Verificar: compare o total com o seu registo de faturas.*

17. **Faturas de fornecedores a rever.** "Que faturas de fornecedores recebidas este mês estão à espera de revisão? Mostra o fornecedor, o montante e a data."
    *Ferramentas: leitura (faturas recebidas). Verificar: qualquer aviso de IBAN vem primeiro.*

## Correio e administração

18. **Triagem do correio.** "Lista as mensagens recebidas no endereço de faturas nos últimos 3 dias, agrupadas por remetente. Marca como urgente tudo o que mencione uma alteração bancária ou um pagamento."
    *Ferramentas: leitura (correio do hotel). Verificar: o remetente é uma alegação, não uma prova; confirme por telefone.*

19. **Pedidos de pagamento do Expedia.** "Que pedidos de pagamento do Expedia Collect continuam abertos? Mostra a reserva e o montante."
    *Ferramentas: leitura. Verificar: confirme no ecrã do Expedia antes de contactar um hóspede.*

20. **Links de pagamento.** "Que reservas com saldo ainda não têm link de pagamento? Não crie nenhum."
    *Ferramentas: leitura. Verificar: criar links é um passo separado que uma pessoa aprova.*

## Equipas e planeamento

21. **Passagem de turno.** "Dá-me uma passagem de turno para esta noite: chegadas, partidas, problemas em aberto e tudo o que tenha um problema de pagamento. Em menos de 150 palavras."
    *Ferramentas: leitura. Verificar: uma vista rápida ao painel antes de o turno começar.*

22. **Lista das limpezas.** "Lista os quartos com check-out hoje e os quartos com check-in amanhã, em duas colunas, para que as limpezas possam planear a rotação."
    *Ferramentas: leitura. Verificar: as atribuições de quartos mudam ao longo do dia.*

23. **Camas extra.** "Que chegadas dos próximos 7 dias precisam de uma cama extra ou de um berço? Mostra o tipo de quarto e o número de hóspedes."
    *Ferramentas: leitura. Verificar: confirme com o hóspede antes de preparar o quarto.*

## Trabalhar com as respostas

24. **Pedir o método.** "Diz-me que ferramentas usaste, a janela de datas e os filtros. Depois dá a resposta."
    *Use sempre que a resposta importe, como um pagamento ou uma fatura.*

25. **Pedir a incerteza.** "O que há de incerto ou em falta nesta resposta? Que campo não encontraste?"
    *Use quando um número parecer demasiado limpo.*

## Regras para todos os prompts

- Diga as datas por extenso, como 3 a 7 de março de 2027.
- Peça as ferramentas e os filtros usados quando um número vai determinar uma decisão.
- Peça uma proposta antes de qualquer alteração e leia-a.
- Mantenha o assistente em ferramentas de leitura, a menos que uma pessoa acompanhe cada passo.

A seguir: [as seis formas de controlar o Little Hotelier](/blog/ways-to-control-little-hotelier-with-ai-and-code) ou [o guia de decisão WebMCP, MCP e REST](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).
