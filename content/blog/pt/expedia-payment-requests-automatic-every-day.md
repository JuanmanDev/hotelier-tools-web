---
title: "Peça à Expedia para lhe pagar todos os dias, automaticamente: pare de copiar IDs de reserva no Partner Central"
seoTitle: "Automatize os pedidos de pagamento Expedia todos os dias"
description: "Pare de colar IDs de reserva no Partner Central. O Hotelier Tools pede todas as manhãs à Expedia para pagar cada estadia, sem esquecer nenhum pagamento."
date: 2026-12-03
category: invoicing
tags: [expedia, expedia collect, pagamentos, partner central, automação, hostel, tarefas agendadas]
keywords: [automatizar pedido pagamento expedia, expedia collect pedido pagamento automatico, copiar id reserva expedia partner central, pedido pagamento expedia todos os dias, receber expedia automaticamente, pagamentos expedia collect hotel hostel, deixar pedir pagamentos expedia manualmente, automacao partner central pagamentos]
feature: automated-checks
demoPath: /credentials/expedia-extranet/automatic-requests
cover: /images/blog/demo/en/expedia-collect-preview-run.webp
coverAlt: "Detalhes da execução da tarefa Request Expedia Collect payments no Hotelier Tools, marcada como Success: em pré-visualização, 1 estadia seria pedida à Expedia (54,08 EUR) e 2 estadias recusadas antes pela Expedia ficam para uma pessoa"
faq:
  - q: "A Expedia paga-me todos os dias se eu automatizar os pedidos?"
    a: "Não. O que corre todos os dias é o pedido. A Expedia paga depois cada pedido segundo as suas condições de pagamento, normalmente 30 dias mais tarde, mais 2 a 8 dias bancários. Pedir todas as manhãs garante que nenhuma estadia espera semanas e nenhuma fica esquecida."
  - q: "Ainda tenho de copiar IDs de reserva no Partner Central?"
    a: "Não para as estadias Expedia Collect pedidas a partir do Hotelier Tools. A tarefa agendada encontra as estadias com check-out feito, envia o mesmo pedido Create Invoice que o Partner Central e guarda o queue ID da Expedia para cada uma."
  - q: "Pode pedir duas vezes à Expedia pela mesma estadia?"
    a: "Não. Cada estadia é reservada antes de ser enviada, quer seja uma pessoa, a tarefa diária ou a verificação no check-out a pedir. Estadias recusadas ou sem resposta da Expedia ficam para uma pessoa rever."
  - q: "É totalmente automático sem intervenção?"
    a: "Quase. Nunca inicia sessão sozinho no Partner Central: uma pessoa entra uma vez, e a tarefa Keep Expedia signed in mantém essa sessão ativa. Se a Expedia encerrar a sessão, alguém volta a entrar. As estadias recusadas também precisam de uma pessoa."
  - q: "Cobra os cartões virtuais da Expedia?"
    a: "Não. Estadias pagas por cartão virtual aparecem como Virtual card e são ignoradas. Cobre-as no seu próprio terminal a partir da data de check-in."
  - q: "O Hotelier Tools faz parte da Expedia ou do Little Hotelier?"
    a: "Não. O Hotelier Tools é independente e não é afiliado nem aprovado pela Expedia Group, SiteMinder ou Little Hotelier. Funciona com o seu próprio login do Little Hotelier e o seu próprio login do Partner Central."
---

Com o Expedia Collect, a Expedia guarda o dinheiro do hóspede até você o pedir. Para a maioria dos pequenos hotéis e hostels isso significa uma tarefa repetitiva: abrir o Partner Central, pesquisar um intervalo de datas, copiar IDs de reserva, marcar as estadias, criar a fatura e anotar o queue ID. Se o fizer tarde, o dinheiro chega tarde. Se se esquecer de uma estadia, a Expedia nunca a paga. O Hotelier Tools (beta) faz essa ronda por si todas as manhãs: encontra as estadias que fizeram check-out, pede à Expedia para as pagar e guarda o registo de cada resposta. Deixa de andar atrás da Expedia e volta a focar-se nos hóspedes.

Para toda a mecânica (cartão virtual, pedido de pagamento, pagamentos automáticos e o limite de 365 dias), leia [Expedia Collect: como receber com o cartão virtual ou um pedido de pagamento](/blog/expedia-collect-payment-requests).

## A tarefa aborrecida que pode largar

Pedir manualmente um pagamento Expedia Collect é sempre assim:

1. Inicie sessão no Partner Central e abra **Payments > Request a payment from Expedia Group**.
2. Pesquise **By Date Range** (31 dias no máximo) ou cole até 200 IDs em **By Reservation ID**.
3. Descubra que estadias continuam por pagar e ainda não foram pedidas, normalmente comparando com a sua lista do Little Hotelier.
4. Marque-as, confirme os valores e carregue em **Create Invoice**.
5. Copie o **Transmission Queue ID** para algum lado, para poder acompanhar o pagamento mais tarde.

Nada disto é difícil. É apenas fácil de adiar, e cada semana que adia é uma semana mais tarde em que a Expedia começa a contar o prazo de pagamento. Num mês movimentado também é fácil falhar uma reserva entre dezenas.

## Antes e depois

| | À mão no Partner Central | Com o Hotelier Tools |
|---|---|---|
| Encontrar as estadias a pedir | Pesquisar datas, comparar com o PMS | Cada estadia da Expedia já mostra o seu estado de pagamento |
| IDs de reserva | Copiados e colados, 31 dias de cada vez | Nunca copiados: a tarefa apanha-os |
| Quando acontece | Quando alguém se lembra | Todos os dias, por defeito às 09:30 |
| Pedir duas vezes por engano | Possível | Bloqueado: cada estadia é reservada uma única vez |
| Queue IDs e respostas | Num caderno ou numa folha de cálculo | Guardados em cada estadia, com quem pediu |
| Estadias esquecidas | Perdidas após 365 dias | Visíveis como **To request** até alguém tratar delas |

O dinheiro não chega mais depressa do que permitem as condições da Expedia, normalmente 30 dias após cada pedido. O que muda é que cada pedido sai no dia seguinte ao check-out em vez de sair quando alguém arranja tempo.

## Como funciona no Hotelier Tools

### 1. Conecte o Partner Central uma única vez

Em **Credentials > Expedia Partner Central** (`/credentials/expedia-extranet`) inicia sessão com o seu login do Partner Central, ou melhor ainda, com um utilizador separado do Partner Central que convidar para o Hotelier Tools. Na primeira vez a Expedia pode enviar um código por e-mail; escreve-o. A partir daí, a tarefa **Keep Expedia signed in** mantém a sessão ativa a cada 20 minutos.

A mesma página lista cada estadia da Expedia com check-out nas datas que escolher, mostrando onde está o seu dinheiro: **To request**, **Requested**, **Refused by Expedia**, **Reconciled by Expedia**, **Paid by Expedia**, **Virtual card** e mais.

::screenshot{src="/images/blog/demo/en/expedia-collect-payments-states.webp" alt="Cartão Expedia Collect payments no Hotelier Tools: filtros All 7, To request 2 (€224.08), Refused by Expedia 1, Check in Partner Central 1, Requested 1, Reconciled by Expedia 1 e Cancelled 1, e sete estadias de demonstração com valor, estado, quem pediu e queue IDs da Expedia" caption="Cada estadia da Expedia com o ponto em que está o dinheiro. Sem IDs de reserva para copiar: as estadias a pedir já vêm marcadas." path="/credentials/expedia-extranet"}
::

### 2. Ligue o pedido diário

Em **Automatic Expedia payment requests** (`/credentials/expedia-extranet/automatic-requests`), carregue em **Every day at 09:30**. Isso cria a tarefa agendada **Request Expedia Collect payments**. Começa em **Preview**: cada execução escreve as estadias que pediria e não envia nada, para poder verificar algumas manhãs primeiro. Quando a lista estiver certa, mude **What a run does** para **Request: ask Expedia to pay**.

Os valores padrão servem para a maioria das propriedades: pedir quando o check-out tiver 1 dia, olhar 30 dias para trás e enviar no máximo 20 estadias por execução. Também pode limitar o valor por estadia, para que uma estadia invulgarmente alta fique à espera de uma pessoa.

::screenshot{src="/images/blog/demo/en/expedia-collect-preview-run.webp" alt="Detalhes da execução da tarefa Request Expedia Collect payments, marcada como Success: Preview, nothing sent: 1 stay would be requested from Expedia (54.08 EUR). 2 stays Expedia refused or did not answer before are left for a person" caption="Em pré-visualização, a execução de cada manhã lista o que pediria. Mude para Request quando confiar na lista." path="/credentials/expedia-extranet/automatic-requests"}
::

### 3. Ou peça quando o hóspede sai

Se já corre as verificações **When they leave**, a verificação **Expedia Collect payment** pode enviar o pedido no check-out. Podem estar ambas ligadas ao mesmo tempo: uma estadia só é reservada uma vez.

::screenshot{src="/images/blog/demo/en/expedia-collect-checkout-check.webp" alt="Página de verificações When they leave com a verificação Expedia Collect payment, que avisa sobre um valor ainda não pedido e, com a correção ligada, pede à Expedia uma vez por estadia" caption="A verificação no check-out pode pedir à Expedia cada estadia à medida que o hóspede sai." path="/automated-checks/moment/at_checkout"}
::

### 4. Olhe só para as exceções

**Expedia payments** (`/automated-checks/expedia-payments`) guarda cada pedido: quem pediu (uma pessoa, a tarefa diária, a verificação no check-out, o assistente ou a API), o queue ID e o que a Expedia respondeu. Na maioria dos dias não há nada a fazer. Quando a Expedia recusa uma estadia, por exemplo porque o valor não coincide, aparece aqui com o motivo e um botão **Ask again**.

::screenshot{src="/images/blog/demo/en/expedia-collect-payments-history.webp" alt="Página de histórico Expedia payments com filtros, separadores Requested 12, Refused by Expedia 1 e Check in Partner Central 1, um botão Ask again e a lista de pedidos com quem pediu e a resposta da Expedia" caption="O registo de cada pedido. Só o abre para as poucas estadias que a Expedia recusou ou não respondeu." path="/automated-checks/expedia-payments"}
::

## O que ganha de volta

- **Tempo.** Sem sessão semanal no Partner Central, sem IDs copiados, sem folha de cálculo com queue IDs.
- **Dinheiro que lhe teria escapado.** Uma estadia que ninguém pediu continua visível como **To request**, em vez de expirar em silêncio ao fim de 365 dias.
- **Fluxo de caixa mais estável.** Os pedidos saem todos os dias, por isso os pagamentos da Expedia chegam distribuídos ao longo do mês em vez de num único lote atrasado.
- **Tranquilidade.** Cada pedido tem um responsável, um queue ID e uma resposta que pode mostrar ao seu contabilista.
- **Atenção para os hóspedes.** A receção dedica o seu tempo às chegadas e mensagens, não a uma extranet.

## O que não faz

Ser honesto sobre os limites importa mais do que a promessa:

- **Beta.** Os pedidos de pagamento da Expedia foram lançados em novembro de 2026.
- **Nunca inicia sessão sozinho.** Se a Expedia encerrar a sessão, uma pessoa volta a iniciar sessão antes de o pedido seguinte poder sair.
- **Nunca cobra cartões virtuais.** Essas estadias estão marcadas como **Virtual card**; cobre-as no seu terminal.
- **Nunca volta a pedir por iniciativa própria** por uma estadia que a Expedia recusou ou não respondeu. Uma pessoa verifica primeiro o Partner Central, porque pedir duas vezes pode significar receber duas vezes.
- **Usa o seu próprio utilizador do Partner Central.** Os termos de parceiro da Expedia restringem o acesso automatizado ao Partner Central, por isso o Hotelier Tools age apenas como o utilizador com que inicia sessão, e nada é partilhado entre propriedades.

## A Expedia é apenas uma parte

Os pedidos de pagamento são uma de muitas tarefas que o Hotelier Tools retira da secretária de um pequeno hotel ou hostel que usa o Little Hotelier. O mesmo painel também:

- **Vigia as reservas da Expedia e da Booking.com** e avisa quando falta uma no Little Hotelier. Veja [reservas de OTA que faltam no Little Hotelier](/blog/ota-bookings-missing-little-hotelier).
- **Reúne as mensagens de hóspedes da Expedia** numa só caixa de entrada com WhatsApp, Booking.com e e-mail. Veja [mensagens de hóspedes da Expedia](/blog/expedia-guest-messages).
- **Verifica cada reserva** em cinco momentos da estadia: quarto, pagamento, documento de identificação e morada. Veja [verificações automáticas](/blog/automated-checks-little-hotelier-reservations).
- **Emite faturas no check-out** e mantém-nas prontas para o seu contabilista. Veja a [página de Faturação](/tools/bot/invoicing).
- **Prepara respostas aos hóspedes com IA** que você aprova antes de serem enviadas. Veja a [página Caixa de entrada de hóspedes](/tools/bot/guest-inbox).

A lista completa está em [o que o Hotelier Tools pode fazer](/what-hotelier-tools-can-do). O painel é gratuito para todos os hotéis até ao início da faturação a 10 de janeiro de 2027.

::demo-cta{path="/credentials/expedia-extranet/automatic-requests"}
::

::callout{type="info" title="Ferramenta independente"}
O Hotelier Tools não é afiliado nem aprovado pela Expedia Group, SiteMinder ou Little Hotelier. Conecta-se com o login do Little Hotelier do seu próprio hotel e com o seu próprio login do Expedia Partner Central.
::

## Resumo

- O dinheiro do Expedia Collect só é pago depois de o pedir, estadia a estadia.
- O Hotelier Tools pede à Expedia todas as manhãs pelas estadias que fizeram check-out, sem IDs de reserva para copiar.
- Começa em pré-visualização, nunca pede duas vezes, nunca cobra cartões virtuais e nunca inicia sessão sozinho.
- A Expedia continua a pagar segundo as suas próprias condições, normalmente 30 dias após cada pedido; a diferença é que nenhum pedido chega tarde nem fica esquecido.
- Só olha para as poucas estadias que a Expedia recusa e passa o resto do tempo com os seus hóspedes.
