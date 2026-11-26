---
title: "Booking.com e Little Hotelier: onde a ligação falha e como o Hotelier Tools a verifica por si"
seoTitle: "Ligação Booking.com e Little Hotelier: problemas (2026)"
description: "Reservas, restrições, mensagens e pagamentos passam entre o Booking.com e o Little Hotelier. Onde falha e como o Hotelier Tools verifica cada ligação."
date: 2026-11-26
category: operations
tags: [booking.com, little hotelier, channel manager, sincronização, overbooking, automated checks, operações]
keywords: [ligação booking.com little hotelier, sincronização little hotelier booking.com, booking.com não sincroniza little hotelier, problemas channel manager booking.com, problemas little hotelier booking.com, overbooking booking.com little hotelier, sincronização disponibilidade booking.com hotel, verificação channel manager hotel]
feature: automated-checks
demoPath: /automated-checks/issues
cover: /images/blog/demo/en/ota-missing-calendar-double-booked.webp
coverAlt: "Calendário no Hotelier Tools com um quarto em overbooking porque uma reserva do Booking.com não chegou a tempo ao calendário do Little Hotelier"
faq:
  - q: "O que liga o Booking.com ao Little Hotelier?"
    a: "O Little Hotelier funciona como o seu channel manager. As reservas chegam do Booking.com, e a disponibilidade, as tarifas e as restrições seguem para lá. As mensagens dos hóspedes e os pagamentos circulam por caminhos próprios, e por isso uma ligação pode funcionar enquanto outra falha."
  - q: "Qual é a falha de ligação mais comum?"
    a: "Uma reserva que chega tarde ou não chega de todo. Nesse caso o quarto continua à venda noutro canal, e o primeiro sinal é um overbooking ou um hóspede à porta. Confirme a reserva no Booking.com no mesmo dia em que foi feita."
  - q: "O Hotelier Tools avisa-me quando uma reserva do Booking.com desaparece?"
    a: "Sim. As automated checks e o alerta de reserva em falta comparam o que os canais mostram com o que existe no Little Hotelier, para que uma diferença seja assinalada em vez de descoberta no check-in. O alerta só é tão bom quanto a janela de verificação que definir, por isso reveja-a todas as semanas."
  - q: "O Hotelier Tools altera a minha disponibilidade no Booking.com?"
    a: "Restrições como stop sell, CTA e CTD são definidas no Little Hotelier e chegam depois ao Booking.com através dessa ligação. O Hotelier Tools pode mostrar-lhe a política de restrições e o que cada canal tem, para ver quando divergem. Confirme qualquer alteração automática antes de confiar nela."
  - q: "O Hotelier Tools é um produto oficial do Booking.com ou do Little Hotelier?"
    a: "Não. O Hotelier Tools é uma ferramenta independente que usa o seu próprio login do Little Hotelier. Não é afiliado nem recomendado pelo Booking.com ou pela SiteMinder, e não substitui a ligação aos canais."
---

A maioria dos hotéis pensa no Booking.com como uma coisa só: uma página onde aparecem reservas. Na prática, é uma cadeia. O Little Hotelier está no meio como channel manager, e ao longo dessa cadeia correm quatro fluxos diferentes: reservas a entrar, disponibilidade e tarifas a sair, mensagens de hóspedes a circular nos dois sentidos e dinheiro que se move ao seu próprio ritmo. Cada ligação pode falhar sem aviso, e a falha costuma manifestar-se na receção. Este artigo segue essa cadeia, mostra onde se parte e explica o que o Hotelier Tools verifica para que encontre a falha antes de um hóspede.

Para o caso detalhado de uma reserva que nunca chegou, leia [Reserva do Booking.com ou da Expedia que não aparece no Little Hotelier](/blog/ota-bookings-missing-little-hotelier). Para as regras de restrição, leia [CTA, CTD, estadia mínima e stop sell](/blog/little-hotelier-cta-ctd-stop-sell).

## Os quatro fluxos

| Fluxo | Sentido | O que corre mal | O que lhe custa |
|---|---|---|---|
| Reservas | Booking.com para o Little Hotelier | Reserva tardia, em falta ou duplicada | Overbooking, um hóspede sem quarto ou um quarto vendido duas vezes |
| Disponibilidade, tarifas, restrições | Little Hotelier para o Booking.com | Stop sell ou data fechada que não foi atualizada, ou uma tarifa diferente | Uma venda que não queria, ou uma venda perdida |
| Mensagens dos hóspedes | Nos dois sentidos, muitas vezes através da extranet | Uma mensagem vista tarde ou respondida no sítio errado | Hóspedes descontentes, perguntas de check-in sem resposta |
| Dinheiro | Do Booking.com para o hotel, ao seu próprio ritmo | Um cartão recusado ou uma cobrança de no-show não efetuada | Noites por pagar, tempo gasto a cobrar |

Cada linha tem os seus próprios sinais de alerta. A tabela é a primeira coisa a consultar quando algo parece errado.

## Onde a cadeia falha na prática

**Uma reserva chega tarde.** O quarto continua à venda durante alguns minutos depois de o hóspede ter pago. Se outro canal o vender nessa janela, tem um overbooking. A solução é confirmar as novas reservas no calendário no mesmo dia, não no fim da semana.

**Uma restrição não chega ao canal.** Fecha uma data no Little Hotelier, mas o Booking.com continua a vendê-la. Ou o inverso: reabriu uma noite e o canal nunca a recebeu. Seja como for, o calendário e o canal divergem, e só um hóspede dá por isso.

**Dois sistemas editam o mesmo quarto.** Uma tarifa alterada na extranet do Booking.com e depois alterada outra vez no Little Hotelier. Ganha a última a ser gravada, e pode não ser a que queria. Escolha um único sítio para editar preços e restrições e trate o outro como uma simples vista.

**As mensagens ficam na extranet.** Um hóspede escreve no Booking.com sobre um check-in tardio. Ninguém na receção vê, porque a mensagem está num ecrã que a receção não abre. Uma mensagem que espera um dia é uma reclamação.

**O cartão falha, ou o hóspede não aparece.** Uma reserva do Booking.com com cartão inválido ou um no-show exige uma resposta diferente de uma estadia normal: uma cobrança, uma nota ou um cancelamento, consoante a política. [Cartão inválido ou no-show no Booking.com: o que fazer](/blog/booking-com-invalid-card-no-show) explica os passos.

## Porque é que isto continua a acontecer

A cadeia tem quatro responsáveis: o Booking.com, a SiteMinder (que gere a ligação aos canais por trás do Little Hotelier), o Little Hotelier e você. Nenhum deles vê o quadro completo, pelo que ninguém vigia a falha. A ligação também funciona melhor com um ritmo regular. Se uma palavra-passe muda, uma ligação é reautorizada ou um plano é suspenso, os fluxos param em silêncio.

::screenshot{src="/images/blog/demo/en/ota-missing-checks-issues.webp" alt="Lista de problemas das Automated checks no Hotelier Tools a assinalar uma reserva presente num canal mas em falta no Little Hotelier" caption="Uma diferença entre o canal e o Little Hotelier aparece como um problema, com a reserva e o canal identificados, e por isso não é descoberta no check-in." path="/automated-checks/issues"}
::

## O que o Hotelier Tools verifica por si

O Hotelier Tools não substitui a ligação. Vigia os resultados da ligação, a partir de um segundo lugar:

- **Reservas em falta.** A verificação de OTA compara o que o Booking.com mostra com o que existe no Little Hotelier e emite um alerta quando há uma diferença. Veja [o guia das automated checks](/blog/automated-checks-little-hotelier-reservations).
- **Overbookings.** A verificação do calendário mostra onde duas estadias se sobrepõem num quarto, para ver o conflito no mesmo dia.
- **Restrições.** As políticas de restrição permitem ver como estão definidos o stop sell, o CTA e o CTD, para os comparar com o que cada canal tem. Leia [o guia das restrições](/blog/little-hotelier-cta-ctd-stop-sell) para perceber como funciona cada uma.
- **Mensagens.** As mensagens do Booking.com são lidas na mesma caixa de entrada que o WhatsApp e o email, para que a receção as veja sem abrir a extranet. Veja [como gerir as mensagens dos hóspedes do Booking.com](/blog/booking-com-guest-messages).
- **Dinheiro.** A vista de comissões mostra o que o Booking.com retém, para que o valor líquido esperado corresponda ao valor líquido recebido. Veja [quanta comissão cobra o Booking.com](/blog/booking-com-commission).

::screenshot{src="/images/blog/demo/en/ota-missing-calendar-double-booked.webp" alt="Calendário de reservas no Hotelier Tools com um quarto apresentado duas vezes na mesma noite, assinalado como overbooking" caption="Um overbooking é visível no calendário no mesmo dia em que acontece, não no check-in." path="/reservations/calendar"}
::

## Uma rotina diária de cinco minutos

1. **Abra a lista de problemas.** Resolva qualquer problema de OTA ou de calendário das últimas 24 horas.
2. **Confirme as novas reservas.** Verifique que cada uma do Booking.com existe no Little Hotelier com as mesmas datas e o mesmo quarto.
3. **Dê uma vista de olhos ao calendário.** Procure qualquer quarto com duas reservas na mesma noite.
4. **Leia as mensagens do Booking.com.** Responda, ou combine com a receção que as trate, antes do próximo check-in.
5. **Anote qualquer erro de ligação.** Um início de sessão falhado ou uma ligação suspensa vai, no mesmo dia, para quem é responsável pela conta.

## O que não fazer

- Não edite o mesmo preço ou a mesma restrição em dois sítios.
- Não presuma que o canal tem razão só porque parece seguro; consulte o calendário.
- Não cancele uma reserva do Booking.com para resolver um problema de sincronização antes de confirmar que é uma duplicada.
- Não partilhe um login para facilitar a resolução da ligação. Use os logins de equipa e as funções descritas em [funções e permissões da equipa](/blog/team-roles-permissions-little-hotelier).

## Resumo

- A ligação do Booking.com são quatro fluxos, não um: reservas, restrições, mensagens e dinheiro.
- Cada fluxo pode falhar em silêncio, e o primeiro sinal costuma surgir na receção.
- O Little Hotelier continua a ser o channel manager; o Hotelier Tools verifica os resultados a partir de um segundo lugar.
- Uma rotina diária de cinco minutos apanha a maioria das falhas antes de o hóspede chegar.

Guias relacionados: [reservas de OTA em falta](/blog/ota-bookings-missing-little-hotelier), [restrições e stop sell](/blog/little-hotelier-cta-ctd-stop-sell) e [automated checks](/blog/automated-checks-little-hotelier-reservations).
