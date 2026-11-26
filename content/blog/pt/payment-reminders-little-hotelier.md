---
title: "Lembretes de pagamento automáticos para o Little Hotelier: cobre os saldos por pagar antes da chegada"
seoTitle: "Lembretes de pagamento para o Little Hotelier (2026)"
description: "Lembretes automáticos para reservas por pagar no Little Hotelier: aviso ao hóspede antes do check-in, resumo da equipa, pré-visualização e registo de envios."
date: 2026-11-25
category: operations
tags: [pagamentos, lembretes, little hotelier, saldo, automação]
keywords: [lembretes de pagamento little hotelier, lembrete de saldo por pagar hotel, email de lembrete de pagamento hotel, reservas por pagar little hotelier, lembrete automático de pagamento hotel, lembrete antes do check-in por pagar, saldo em dívida little hotelier, lembrete de sinal hotel]
feature: automations
demoPath: /payments/reminders
cover: /images/blog/demo/en/payment-reminders-rule-editor.webp
coverAlt: "Editor de regras de lembretes de pagamento no Hotelier Tools com o nome da regra, os passos de lembrete para hóspedes e para a equipa e o interruptor para ativar a regra"
faq:
  - q: "O Little Hotelier consegue enviar lembretes de pagamento sozinho?"
    a: "Não como uma regra de lembretes que você controle. O Hotelier Tools lê as reservas por pagar no Little Hotelier e envia os lembretes que definir, nos dias que escolher. Cada regra fica desativada até a ativar."
  - q: "Com que lembretes começa uma regra nova?"
    a: "Com dois lembretes ao hóspede, 7 e 2 dias antes do check-in, mais um resumo para a equipa. Pode alterar os dias, adicionar ou remover passos e mudar o nome da regra."
  - q: "Posso ver o que uma regra enviaria antes de a ativar?"
    a: "Sim. A pré-visualização lê o Little Hotelier e mostra o que a regra faria hoje, incluindo as reservas que contactaria. Não envia nada e não cria nada."
  - q: "As reservas pagas ou canceladas recebem lembretes?"
    a: "Não. Um lembrete é recusado para uma reserva cancelada ou paga, e um lembrete que já foi enviado a uma reserva não é enviado duas vezes."
  - q: "Um lembrete cobra ao hóspede?"
    a: "Não. Um lembrete pede ao hóspede que pague. Não cobra dinheiro, e o link de pagamento que o acompanha é o mesmo que cria no Hotelier Tools."
---

Os saldos por pagar são o motivo mais comum para um hotel ligar a um hóspede na véspera da chegada. Os lembretes de pagamento automáticos enviam essa mensagem por si, num calendário que você controla, e registam cada envio para ver a quem se cobrou e quem pagou. Este guia explica como funcionam as regras no Hotelier Tools para o Little Hotelier, como testar uma em segurança e o que mostra o registo.

## Porquê automatizar o lembrete

A maioria dos saldos por pagar não são recusas. O hóspede reservou, pretendia pagar e esqueceu-se. Um lembrete uma semana antes da chegada, e outro mais curto dois dias antes, costuma resolvê-los. Fazê-lo à mão obriga a verificar cada reserva, escrever cada mensagem e lembrar-se de parar quando o hóspede paga. Uma regra faz as três coisas, e faz isso para todas as estadias que cumprem os critérios ao mesmo tempo.

## O que faz uma regra

Uma **regra** escolhe que reservas por pagar vai cobrar e depois envia os seus lembretes:

- **Lembretes ao hóspede.** Cada passo tem o seu próprio momento, por exemplo 7 dias e 2 dias antes do check-in. Cada lembrete pode incluir um link de pagamento, para o hóspede pagar com um clique.
- **Resumo para a equipa.** Uma mensagem para a sua própria equipa com a lista do que ainda está em dívida, para a receção poder fazer o acompanhamento com uma chamada.
- **Um interruptor.** Uma regra é guardada **desativada**. Ative-a quando estiver satisfeito com ela, e começa a escrever aos hóspedes segundo o seu calendário.

Quando cria uma regra, ela começa com os dois lembretes ao hóspede e o resumo para a equipa já definidos. Pode mudar-lhe o nome, alterar os dias, substituir toda a sua configuração ou eliminá-la. Eliminar uma regra remove-a e remove o seu calendário, mas as mensagens que já enviou ficam no registo.

## Teste antes de ir a produção

Use a **pré-visualização** em qualquer regra antes de a ativar. A pré-visualização lê o Little Hotelier e mostra o que a regra faria hoje: que reservas contactaria, em que passo de lembrete cai cada uma e quanto está em dívida. Não envia nada e não cria nada. Também pode pré-visualizar configurações ainda não guardadas, para experimentar uma alteração antes de se comprometer com ela.

::prompt{label="Claude"}
Quais das chegadas desta semana ainda devem dinheiro e o que enviaria hoje uma regra de lembretes a esses hóspedes?
::

Se a pré-visualização listar uma reserva que não esperava, corrija-a no Little Hotelier antes de ativar a regra. Depois de ativa, a regra escreve aos hóspedes por conta própria.

## O que impede um lembrete

Os lembretes são cuidadosos com o que enviam:

- Uma reserva **cancelada** nunca recebe lembrete.
- Uma reserva **paga** não recebe lembrete.
- Um lembrete que **já foi enviado** para uma reserva não volta a ser enviado.
- Também pode enviar-se **um único lembrete** agora, fora do seu calendário, para uma reserva. É recusado para uma reserva cancelada, paga ou que já recebeu o lembrete.

Estas verificações correm sobre a reserva real, não sobre uma cópia, por isso um hóspede que pague depois da pré-visualização não é cobrado por engano.

## Leia o registo

O registo lista todos os lembretes, do mais recente para o mais antigo. Para cada um vê:

- a reserva, e se a mensagem foi para o hóspede ou para a equipa,
- se foi enviada, falhou ou foi ignorada, e o motivo quando não foi enviada,
- o valor que ainda estava em dívida quando foi escrita,
- se o link de pagamento que a acompanhava foi pago.

Consulte o registo passados os primeiros dias. Uma série de falhas costuma apontar para um endereço de hóspede que devolve a mensagem, e pode corrigi-lo no Little Hotelier antes do passo seguinte.

## Lembretes e o resto da sua configuração

Os lembretes de pagamento funcionam junto com as outras ferramentas que já leem as suas reservas:

- As **verificações automáticas** assinalam um saldo por pagar à chegada, para que a receção o veja mesmo que o lembrete não tenha chegado ao hóspede. Veja as [verificações automáticas de reservas](/blog/hotel-front-desk-checklist-automation).
- Os **links de pagamento** são o link que um lembrete pode levar. Crie um para uma única reserva em [links de pagamento para o Little Hotelier](/blog/little-hotelier-payment-links).
- As execuções agendadas usam o mesmo sistema de tarefas que as outras automações, com um registo e um email em caso de falha.

## Boas práticas

- Comece com uma regra para um tipo de quarto ou canal, e consulte o registo durante uma semana antes de adicionar mais.
- Mantenha o primeiro lembrete suficientemente cedo para o hóspede ainda poder pagar antes da chegada.
- Não use um lembrete para cobrar numa disputa. Envie esses casos a uma pessoa.
- Reveja o resumo da equipa todas as manhãs; é a forma mais fácil de apanhar o que o hóspede não respondeu.

## Resumo

- Uma regra de lembretes lê as reservas por pagar do Little Hotelier e envia os lembretes que definir, nos seus dias.
- As regras novas começam com dois lembretes ao hóspede (7 e 2 dias antes do check-in) e um resumo para a equipa, e começam desativadas.
- A pré-visualização mostra o que uma regra faria sem enviar nem criar nada.
- As reservas canceladas, pagas e já lembradas são ignoradas.
- O registo mostra cada envio, falha e omissão, com o valor em dívida.
