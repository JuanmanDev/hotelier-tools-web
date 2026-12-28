---
title: "O hóspede já dorme, mas o Little Hotelier diz que nunca chegou: o que acontece se se esquecer do check-in"
seoTitle: "Esqueceu-se do check-in no Little Hotelier? Faça isto"
description: "O que falha quando não se regista o check-in no Little Hotelier, como encontrar essas reservas hoje ou amanhã e uma rotina curta para fechar a receção."
date: 2026-12-28
category: operations
tags: [check-in, receção, chegadas, no-show, listas do dia, little hotelier]
keywords: [esqueci-me de fazer check-in little hotelier, fazer check-in hóspede little hotelier, hóspede sem check-in, alterar estado reserva little hotelier, reserva confirmada após chegada, no-show little hotelier, chegadas sem check-in]
feature: dashboard
demoPath: /daily
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Listas do dia do Hotelier Tools no separador Chegadas para sábado, 7 de novembro de 2026: Emma Berg no quarto 201 e Onur Marino no quarto 104, sem «Check-in feito» na coluna Notas"
faq:
  - q: "Como fazer check-in de um hóspede no Little Hotelier?"
    a: "Na versão clássica, abra a reserva em Front Desk, em Reservations ou Calendar, vá ao separador Details e altere o estado de Confirmed para Checked-in na lista pendente no canto inferior direito. Faz-se uma reserva de cada vez."
  - q: "É possível fazer o check-in de um hóspede no dia seguinte?"
    a: "Sim, se o hóspede tiver chegado mesmo. O relatório do INE no Hotelier Tools (o inquérito à ocupação hoteleira em Espanha) conta a entrada pela data de chegada da reserva, não pela hora em que se carregou no botão, pelo que registá-lo tarde não passa a entrada para outro dia."
  - q: "O Hotelier Tools avisa na mesma noite se faltar um check-in?"
    a: "Não. Não existe nenhum alerta para as chegadas de hoje. É preciso abrir Listas do dia, ir ao separador Chegadas e procurar nomes sem «Check-in feito». No dia seguinte, o bloco «Precisa de alguém» mostra quem ainda está alojado e sem check-in."
  - q: "O Little Hotelier tem um estado de no-show?"
    a: "Não encontrámos nenhum no seu centro de ajuda. O filtro de reservas na nova plataforma oferece Confirmed, Checked in, Checked out e Cancelled. Se o hóspede não apareceu, a reserva fica em Confirmed até alguém a cancelar ou alterar."
  - q: "E se o hóspede já tiver saído e nunca lhe tiverem feito o check-in?"
    a: "Confirme que dormiu mesmo no alojamento, registe o check-in e depois o check-out, por essa ordem. Em seguida, verifique à mão se ainda falta emitir a fatura."
  - q: "O Hotelier Tools é feito pelo Little Hotelier?"
    a: "Não. O Hotelier Tools é independente: não está associado nem tem o aval da SiteMinder ou do Little Hotelier. Lê e altera as reservas usando as credenciais de acesso ao Little Hotelier do próprio alojamento."
---

Se o seu pequeno hotel, casa de hóspedes ou alojamento local usa o Little Hotelier e se esquece de registar o check-in, a reserva fica em **Confirmed**, mesmo que o hóspede já esteja a dormir há seis horas. Resolve-se alterando o estado para **Checked-in**, e também o pode fazer no dia seguinte. Corrigir é fácil. Dar por isso é que custa.

Acontece a toda a gente. Chegam três casais ao mesmo tempo, o telefone toca, há chaves para entregar, o pequeno-almoço para explicar, e o clique fica para depois. Às onze da noite, o hóspede do quarto 12 está a ressonar e, segundo o computador, ainda não chegou.

Este guia explica o que falha, como encontrar essas reservas à mão e com o Hotelier Tools, e o que fazer com quem realmente não apareceu. Confirmámos os passos do Little Hotelier no seu centro de ajuda em dezembro de 2026. Os nomes dos menus aparecem em inglês, tal como no centro de ajuda; no seu ecrã podem surgir traduzidos.

## O que acontece se não registar o check-in no Little Hotelier?

Nessa noite, quase nada. O hóspede dorme na mesma. O problema vem depois, porque muitas tarefas olham para o estado da reserva para decidir o que fazer.

A ajuda do Little Hotelier explica que **Confirmed** significa que o hóspede ainda não fez check-in, e que os estados servem para os relatórios baterem certo e para saber quando um quarto está pronto a limpar ([Alterar o estado de uma reserva](https://helpcentre.littlehotelier.com/en/articles/8674163-change-the-status-of-a-reservation)).

| O que falha | Porquê |
|---|---|
| **Os totais de hóspedes** | O Little Hotelier avisa que um hóspede que ficou alojado e continua em Confirmed não entra nas contas ([ajuda sobre exportação de reservas](https://helpcentre.littlehotelier.com/en/articles/8673668-run-and-export-reservations-information)) |
| **A comunicação de chegadas às autoridades**, se usar o Guest Engagement do Little Hotelier | A ajuda indica que a comunicação é enviada [após o check-in](https://helpcentre.littlehotelier.com/en/articles/10066500-automated-compliance-reporting) |
| **Check-out automático** no Hotelier Tools, se o tiver ativado | Só fecha estadias com check-in feito. Deixa as restantes como estão |
| **Fatura à saída** no Hotelier Tools (`/invoice-on-leave`, beta) | Só é emitida para estadias com check-out feito. Se a reserva continuar em Confirmed, não há fatura |
| **O relatório do INE** no Hotelier Tools (o inquérito à ocupação hoteleira do instituto de estatística espanhol; apenas para hotéis em Espanha) | Uma reserva sem check-in não soma entradas nem dormidas, e o relatório não fica pronto enquanto houver uma chegada passada por esclarecer |
| **A verificação de dados em falta** no Hotelier Tools (beta) | A verificação de país e província olha para reservas com check-in ou check-out registado. Ninguém pede dados a um hóspede que «não chegou» |

Seis coisas dependentes de um único clique.

## Como encontrar os hóspedes de hoje sem check-in?

Faça-o ao fim do dia, quando já quase não espera mais ninguém. A lista é curta e ainda se lembra das caras.

### No Little Hotelier

Na versão clássica:

1. Vá a **My Apps > Front Desk > Reservations**.
2. Escolha **Check-in** como tipo de data e selecione o dia de hoje.
3. Escolha o estado **Confirmed** e prima **Search**.

Na nova plataforma é no separador **Reservations**: tipo de data **Check-in**, estado **Confirmed**, hoje tanto no primeiro como no último dia e depois **Search** ([ajuda da plataforma](https://help-platform.littlehotelier.com/en/articles/10748772-managing-reservations-in-little-hotelier)).

O resultado são as chegadas de hoje que ninguém registou. O calendário também ajuda: uma reserva confirmada aparece a laranja ou amarelo e uma com check-in feito a verde. Há mais sobre as cores no [guia do calendário de reservas](/blog/little-hotelier-reservation-calendar).

Para corrigir uma reserva na versão clássica, abra-a, vá ao separador **Details** e altere o estado na lista pendente no canto inferior direito. Uma reserva de cada vez.

### No Hotelier Tools: Listas do dia, separador Chegadas

1. Abra **Listas do dia** e vá ao separador **Chegadas** (`/daily/arrivals`).
2. Prima **Atualizar**. A página guarda o que leu durante alguns minutos e, à noite, convém ver os dados mais recentes.
3. Olhe para a coluna **Notas**. Quem já tem check-in mostra «Check-in feito». Os restantes são os que precisa de rever.
4. Clique no nome do hóspede. A reserva abre num painel lateral, sem sair da lista.
5. Se o hóspede estiver no alojamento, prima **Fazer check-in** e confirme. A alteração é gravada no Little Hotelier.

::screenshot{src="/images/blog/demo/en/daily-lists-arrivals.webp" alt="Separador Chegadas de Listas do dia para sábado, 7 de novembro de 2026 na demonstração do Hotelier Tools: Emma Berg no quarto 201 com saldo em dívida de 342,78 € e a nota «Saldo em dívida», e Onur Marino no quarto 104; nenhum tem a nota Check-in feito" caption="Duas chegadas e nenhuma mostra «Check-in feito» em Notas. Se já estiverem nos quartos, falta um clique em cada uma." path="/daily/arrivals"}
::

Não confunda duas colunas. **Check-in online** indica se o hóspede preencheu o formulário online antes de chegar. «Check-in feito», em **Notas**, indica que a chegada foi registada. Alguém pode ter o formulário impecável e continuar em Confirmed.

Se escolher o hóspede errado, o mesmo painel tem **Anular o check-in**. Precisa de uma conta com permissão para alterar reservas.

### Uma vista guardada, para não configurar os filtros todas as noites

A tabela **Reservas** (`/reservations`) faz o mesmo com filtros. Escolha **Hoje** nas datas, defina «Datas de» para **Chegada** e **Estado** para **Confirmada**. Ficam apenas as chegadas de hoje sem check-in.

Guarde-a com **Guardar como nova vista…** e dê-lhe um nome claro, como «Sem check-in hoje». Com **Partilhar com a equipa**, todo o turno consegue vê-la. Amanhã mostrará as chegadas de amanhã.

::callout{type="warning" title="Sem alerta no próprio dia"}
Nenhuma destas listas o vai avisar às onze da noite. O Hotelier Tools não envia alertas para as chegadas de hoje sem check-in: tem de abrir a lista. Por isso funciona melhor como hábito de fecho de receção do que como boa intenção.
::

## E as de ontem? O bloco «Precisa de alguém»

Na manhã seguinte, abra **Listas do dia** (`/daily`) no separador **Resumo**. O bloco **Precisa de alguém** mostra uma linha como «Nuria Campos ainda não fez check-in» por cada hóspede que chegou num dia anterior, continua alojado e não tem check-in. No separador **Alojados**, a mesma reserva traz a nota «Sem check-in».

Há uma lacuna que convém conhecer: **as estadias de uma noite não aparecem aí**. Quem chegou ontem e sai hoje já não conta como alojado. Para os ver, prima a seta **Dia anterior** e abra **Chegadas**. Quem estiver na lista de ontem sem «Check-in feito» ficou por registar, quer fique uma noite quer fique dez.

| Quando olha | Onde | O que encontra | O que fica de fora |
|---|---|---|---|
| Hoje à noite | **Chegadas** de hoje | Todas as chegadas de hoje por registar | Nada, mas tem de abrir a lista por iniciativa própria |
| Amanhã | **Resumo**, «Precisa de alguém» | Hóspedes ainda alojados sem check-in | Estadias de uma noite |
| Amanhã | **Dia anterior** e **Chegadas** | Todas as chegadas de ontem por registar | As de dias anteriores |
| Com a tarefa de check-out ativada | O respetivo e-mail de relatório | Reservas Confirmed dos últimos 30 dias cuja data de chegada já passou | As chegadas de hoje |

Sobre essa última linha: a tarefa **Fazer check-out dos hóspedes**, em **Verificações automáticas** (`/automated-checks`), lista essas reservas como possíveis no-shows e não lhes toca. Mas a sua função principal é outra: fazer check-out, no Little Hotelier, às estadias que podem ser fechadas. Vem desativada de origem. Ative-a se quiser ambas as coisas, não apenas a lista. Está em beta e explicamo-la na [checklist de receção do hotel](/blog/hotel-front-desk-checklist-automation).

## Exemplo: três reservas por registar, três respostas diferentes

O Hostal Mirador (um hostal é uma pequena pensão espanhola) é fictício e tem doze quartos. Na quinta-feira, 14 de janeiro de 2027, esperava cinco chegadas. Às onze da noite, em **Chegadas**, duas mostram «Check-in feito» e três não:

| Hóspede | Quarto | Estadia | Valor | O que aconteceu na realidade |
|---|---|---|---|---|
| Nuria Campos, 2 pessoas | 12 | 14 a 16 de janeiro | 138,00 € | Chegou às seis da tarde |
| Paul Weber, 1 pessoa | 7 | 14 a 15 de janeiro | 62,00 € | Chegou às nove e pediu fatura |
| Tomás Rivas, 2 pessoas | 3 | 14 a 17 de janeiro | 207,00 € | Não apareceu |

Se alguém abrir a lista nessa noite, são dois cliques e um telefonema para o Tomás.

Se ninguém a abrir, sexta-feira corre assim:

- **«Precisa de alguém» mostra a Nuria e o Tomás.** Ambos parecem alojados, porque as noites da estadia ainda decorrem. O programa não sabe que uma está a tomar o pequeno-almoço e o outro nunca apareceu. Só quem está na receção sabe isso.
- **O Paul não aparece na lista.** Sai nessa mesma sexta-feira. É preciso procurá-lo nas **Chegadas** de quinta-feira.
- **A fatura do Paul não é gerada.** A tarefa de faturação procura estadias com check-out feito, e a dele continua em Confirmed.
- **Se ninguém corrigir e o hostal responder ao inquérito do INE, faltarão 3 entradas e 5 dormidas no relatório.** A Nuria são 2 pessoas durante 2 noites, logo 4. O Paul é 1 pessoa durante 1 noite, logo 1.

Correção na sexta-feira: fazer o check-in da Nuria; fazer o check-in e depois o check-out do Paul e rever a fatura; e, quanto ao Tomás, não fazer check-in nenhum.

## E se não apareceu? Como tratar um no-show no Little Hotelier

Antes de registar o que quer que seja, confirme se a pessoa dormiu mesmo no alojamento. **Nunca faça check-in a quem não chegou** só para limpar a lista. Criaria uma estadia falsa: entraria no relatório do INE e poderia acabar com check-out e fatura.

Não encontrámos um estado de no-show na ajuda do Little Hotelier. Um hóspede que não apareceu e um que ninguém registou ficam com o mesmo aspeto, pelo que compensa decidir cedo, enquanto alguém no turno ainda se lembra.

Conforme o caso:

1. **Reserva do Booking.com:** assinale o no-show no Booking.com dentro do prazo. Os passos e prazos estão em [cartão inválido ou no-show no Booking.com](/blog/booking-com-invalid-card-no-show).
2. **Reserva direta ou por telefone:** ligue primeiro. Depois aplique as suas condições e, se for o caso, cancele a reserva no Little Hotelier. Não existe botão para cancelar reservas no painel do Hotelier Tools.
3. **Se responder ao inquérito do INE (Espanha):** no relatório do Hotelier Tools pode premir **Não chegou** junto à reserva para que deixe de bloquear o relatório. Explicamos tudo passo a passo no [guia do inquérito de ocupação hoteleira do INE](/blog/ine-hotel-occupancy-survey).

## Uma rotina curta antes de fechar a receção

Cole isto ao lado do computador:

1. Abra **Chegadas** de hoje e prima **Atualizar**.
2. Para cada nome sem «Check-in feito», pergunte: está no alojamento?
3. **Se estiver:** complete primeiro os dados e só depois registe o check-in.
4. **Se não estiver mas ainda puder chegar:** veja a hora prevista e deixe uma nota para o turno seguinte.
5. **Se não estiver e já não contar com ele:** telefone e trate o caso como no-show.
6. De manhã, prima **Dia anterior** e reveja as **Chegadas** de ontem. Assim apanha também quem chegou de madrugada.

A ordem no passo 3 importa se usar o Guest Engagement. O Little Hotelier pede que se preencha o formulário de check-in **antes** de passar a reserva para Checked-in, caso contrário a comunicação pode seguir com dados em falta.

Em Espanha, os dados dos viajantes também têm de ser comunicados no prazo de 24 horas após o início da estadia, esteja o check-in registado ou não. Os detalhes estão em [SES.Hospedajes com o Little Hotelier](/blog/ses-hospedajes-little-hotelier) (o SES.Hospedajes é o registo de hóspedes do Ministério do Interior).

::demo-cta{path="/daily"}
::

## Também pode perguntar à sua IA

Se tiver ligado o seu próprio assistente ao Hotelier Tools, ele consegue ler a lista diária. A ligação está em beta e existe um guia para o [Claude](/blog/connect-claude-to-little-hotelier), um para o [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) e outro para o [Gemini, Grok e Codex](/blog/connect-gemini-grok-codex-to-little-hotelier). Copie isto:

::prompt{label="Claude"}
Quem chega hoje e ainda não tem check-in feito? Diz-me o nome, o quarto, a referência da reserva e a hora prevista de chegada. Verifica também as chegadas de ontem. Não alteres nada, dá-me apenas a lista.
::

O assistente responde quando lhe pergunta. Não fica de vigia à porta. E mantenha o «não alteres nada»: o assistente também consegue registar um check-in se lhe pedir, e quem sabe se o hóspede está no quarto é quem está na receção.

## Limites, para não haver surpresas

- **Não há alerta no próprio dia**, nem por e-mail nem no telemóvel.
- **O Hotelier Tools não sabe quem entrou pela porta.** Mostra quais as reservas que estão por registar. Decidir se o hóspede chegou cabe-lhe a si.
- **Os estados seguem uma ordem.** No Hotelier Tools, uma reserva confirmada passa a check-in feito e depois a check-out feito, sem saltar etapas.
- **Registar tarde corrige o estado, não o resto.** Se o hóspede já saiu, verifique a fatura e os dados à mão. Há ajuda em [como enviar a fatura ao hóspede no check-out](/blog/send-invoice-to-guest-at-checkout).
- **O painel do Hotelier Tools está marcado como beta.** O seu registo de hóspedes está em alfa e o envio automático só inclui reservas com check-in feito.

O Hotelier Tools é uma ferramenta independente. Não está associado nem tem o aval da SiteMinder ou do Little Hotelier. Usa as credenciais de acesso ao Little Hotelier do próprio alojamento.

Pode começar a usar o Hotelier Tools **grátis, sem cartão**: [crie a sua conta](https://dashboard.hotelier.tools/register) ou espreite primeiro a [demonstração aberta](https://demo.hotelier.tools), que não exige registo.

## Resumo

- Sem check-in a reserva fica em Confirmed, e os totais, o check-out, a fatura e, em Espanha, o relatório do INE dependem todos disso.
- Hoje à noite: **Listas do dia > Chegadas** (`/daily/arrivals`) e ver quem não mostra «Check-in feito». No Little Hotelier, Reservations por data de check-in e estado Confirmed.
- Amanhã: «Precisa de alguém» para quem ainda está alojado e **Dia anterior** com **Chegadas** para estadias de uma noite.
- Confirme primeiro se chegaram. Fazer check-in a quem não veio cria uma estadia falsa.
- Se já saíram, faça check-in, depois check-out e verifique a fatura.

Para passar todas as listas da manhã para papel, continue com [listas imprimíveis de chegadas, saídas e limpeza](/blog/little-hotelier-daily-lists).
