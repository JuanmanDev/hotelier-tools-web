---
title: "Verificações automáticas das reservas do Little Hotelier: detete quartos, documentos e saldos em falta em cada fase da estadia"
seoTitle: "Verificações automáticas de reservas para o Little Hotelier"
description: "As verificações automáticas leem o Little Hotelier em cinco momentos da estadia e assinalam quartos, documentos, moradas, saldos e hóspedes a evitar."
date: 2026-11-25
category: operations
tags: [verificações automáticas, reservas, little hotelier, receção, conformidade]
keywords: [verificações automáticas little hotelier, verificação de reservas hotel, verificação de quarto em falta hotel, verificação de documento de identidade hóspede hotel, automação lista de check-in hotel, alerta de saldo por pagar hotel, verificação de hóspedes a não aceitar hotel, problemas de reservas little hotelier]
feature: automated-checks
demoPath: /automated-checks/issues
cover: /images/blog/demo/en/automated-checks-issues.webp
coverAlt: "Página de problemas das Automated Checks no Hotelier Tools com problemas de reservas como um quarto em falta, um documento em falta ou um saldo por pagar, agrupados por reserva com um botão Verify"
faq:
  - q: "O que procuram as verificações automáticas no Little Hotelier?"
    a: "Um quarto não atribuído, um documento de identidade ou morada em falta, um saldo por pagar e um hóspede na sua lista de não aceitar de novo. Que verificações correm depende do momento da estadia."
  - q: "As verificações alteram as minhas reservas?"
    a: "Não. Só alertam. Nenhuma verificação edita, cancela nem cobra uma reserva. A única exceção é o check-out automático opcional, que escreve no Little Hotelier e vem desativado por defeito."
  - q: "Como fecho um problema?"
    a: "Corrija a reserva no Little Hotelier e depois carregue em Verify no problema. As verificações correm de novo nessa reserva e o problema fecha-se quando o erro desaparece."
  - q: "Com que frequência correm as verificações?"
    a: "No máximo uma vez por hora para cada tarefa, porque cada execução inicia sessão no Little Hotelier."
  - q: "Que verificações tenho de continuar a fazer à mão?"
    a: "Cartões inválidos do Booking.com, número de hóspedes e horas de chegada. Isso exige que uma pessoa leia a reserva e decida."
---

A maioria dos problemas da receção são visíveis no Little Hotelier dias antes de o hóspede chegar: uma estadia sem quarto, um documento em falta, uma morada em branco, um saldo que ninguém cobrou. As verificações automáticas leem as suas reservas segundo um calendário e põem esses problemas numa só lista, agrupados por reserva, para serem corrigidos antes de o hóspede estar ao balcão. Este guia explica os cinco momentos de uma estadia, como os ativar e como se fecha um problema.

## Cinco momentos de uma estadia

Cada momento é uma tarefa agendada própria e verifica um conjunto diferente de coisas:

| Momento | Que reservas | O que verifica |
|---|---|---|
| Depois de fazer uma reserva | Reservadas ontem e hoje | Quarto, documento, morada e a lista de não aceitar de novo |
| Antes de chegarem | Check-in de hoje até 7 dias à frente (1 a 60 dias, ajustável) | Quarto, pagamento e a lista de não aceitar de novo |
| Quando chegam | Check-in hoje | Documento, morada e quarto |
| Enquanto estão cá | Check-in nos últimos 7 dias (ajustável) | Documento e morada |
| Quando saem | Check-out hoje | Documento, morada e saldo |

O momento "antes de chegarem" é o melhor sítio para começar. Apanha uma estadia sem quarto enquanto ainda há tempo para atribuir um.

## Ative um momento

Abra o momento em **Automated Checks** (`/automated-checks`), ative ou desative as suas verificações e carregue em **Save and activate task**. O Hotelier Tools cria a tarefa com um calendário. Antes de confiar nela, verifique o calendário na página de tarefas agendadas, para saber quando corre.

Precisa de ter o Little Hotelier ligado em **Credentials**, e os destinatários dos relatórios definidos em **Settings > Notifications**. Cada execução envia um email de relatório a esses destinatários.

::callout{type="note" title="Beta, e só alerta"}
As verificações automáticas estão em beta. Leem o Little Hotelier e levantam problemas, mas não alteram, cancelam nem cobram uma reserva. Reveja a lista de problemas antes de agir e mantenha o seu próprio processo para o contacto com os hóspedes.
::

## Trabalhe os problemas

Os problemas aparecem em **Issues** (`/automated-checks/issues`), agrupados por reserva, pelo que uma reserva com dois problemas surge como uma só entrada. Para cada um:

1. Abra a reserva e corrija-a no Little Hotelier: atribua o quarto, junte o documento, complete a morada ou registe o pagamento.
2. De volta ao problema, carregue em **Verify**. As verificações correm de novo nessa reserva e o problema fecha-se se o erro desapareceu.

Se um problema não é seu para resolver, como um hóspede que não enviou o documento, deixe o problema aberto e anote o passo seguinte na reserva. O relatório continua a mostrá-lo até estar resolvido.

## A lista de não aceitar de novo

A **Do-not-rebook list** (`/automated-checks/watchlist`) guarda os hóspedes que assinalou. Todas as noites, as verificações comparam as novas reservas e as próximas chegadas com essa lista. Uma coincidência torna-se um problema e uma linha no relatório.

Uma coincidência nunca recusa um hóspede. Avisa a sua equipa de que uma reserva precisa de uma decisão. Como manter uma lista destas de forma legal, e o que lá pôr, está explicado no [guia da lista de não alugar](/blog/hotel-do-not-rent-list).

## O que as verificações não fazem

Alguns problemas precisam de uma pessoa, e as verificações não fingem o contrário:

- Os **cartões inválidos do Booking.com** exigem uma decisão sobre o que fazer com o hóspede.
- O **número de hóspedes e as horas de chegada** não se verificam automaticamente; continuam a ser uma verificação manual.
- Os **pagamentos** são assinalados como um saldo por pagar, mas o lembrete e a conversa ficam consigo. Para lembretes, veja os [lembretes de pagamento automáticos](/blog/payment-reminders-little-hotelier).

Para a rotina por trás das verificações, leia [a lista de verificação da receção](/blog/hotel-front-desk-checklist-automation).

## Limites a conhecer

- **Frequência.** No máximo uma vez por hora para cada tarefa, porque cada execução inicia sessão no Little Hotelier.
- **Início de sessão.** Se a palavra-passe do seu Little Hotelier expirar, as tarefas ficam em pausa em vez de voltarem a tentar até guardar a nova.
- **Só alertas.** Nada é editado no Little Hotelier a menos que ative o check-out automático opcional, que vem desativado por defeito.

## Resumo

- As verificações correm em cinco momentos de uma estadia, cada um com a sua tarefa e a sua lista de verificações.
- Os problemas são agrupados por reserva, pelo que uma reserva com vários problemas é um só item.
- Corrija a reserva no Little Hotelier e depois carregue em Verify para fechar o problema.
- A lista de não aceitar de novo é comparada todas as noites, e uma coincidência é uma decisão para a sua equipa, não uma recusa automática.
- As verificações só alertam, e três casos continuam manuais: cartões inválidos do Booking.com, número de hóspedes e horas de chegada.
