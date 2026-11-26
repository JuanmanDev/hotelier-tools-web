---
title: "Preços da concorrência para o seu hotel: veja o que cobram os hotéis próximos cada noite e onde estão os seus canais"
seoTitle: "Preços da concorrência para hotéis: tarifas noite a noite"
description: "Veja o que cobram os hotéis próximos cada noite, quão recente é cada preço, pondere os rivais reais e compare as suas tarifas por canal com o Little Hotelier."
date: 2026-11-25
category: pricing
tags: [preços da concorrência, rate shopping, preços, paridade de canais, receita]
keywords: [preços da concorrência hotel, rate shopping hotel, comparar preços de hotéis próximos, monitorização de tarifas da concorrência hotel, paridade de canais hotel, verificação de paridade booking.com hotel, ferramenta de comparação de preços hotel, preços da concorrência little hotelier]
feature: dynamic-pricing
demoPath: /competitor-prices
cover: /images/blog/demo/en/competitor-prices.webp
coverAlt: "Página Competitor Prices no Hotelier Tools com os preços noite a noite de hotéis próximos junto à tarifa da propriedade, com a data da última leitura de cada noite"
faq:
  - q: "Com que frequência se leem os preços da concorrência?"
    a: "Cada noite tem uma data de frescura, a última vez que foi lida. Uma atualização só põe em fila uma recolha para as noites mais antigas do que a definição de frescura, e uma janela sem nada desatualizado não volta a ser lida a menos que o force."
  - q: "Posso ver o que faria a atualização antes de correr?"
    a: "Sim. Uma simulação (dry run) apenas diz que noites seriam lidas, e não envia nenhuma recolha."
  - q: "Que concorrentes contam no preço?"
    a: "A cidade e os concorrentes diretos que fixar decidem a mediana do mercado. Cada concorrente fixado tem um peso de 0 a 5: 0 mostra o hotel mas não o conta, 3 é o valor por defeito de um hotel fixado, e os outros hotéis comparáveis contam com 1."
  - q: "O que é a paridade de canais?"
    a: "A paridade compara o seu preço em cada canal com a sua tarifa base do Little Hotelier, noite a noite até 28 noites. Mostra paridade, um desconto como uma oferta móvel ou para membros, ou um acréscimo."
  - q: "Os preços da concorrência alteram as minhas tarifas sozinhos?"
    a: "Não, a menos que ative o piloto automático. As recomendações só são escritas no Little Hotelier depois de as confirmar."
---

Uma tarifa só é boa se souber o que o mercado cobra pela mesma noite. Os preços da concorrência mostram o que pedem os hotéis à sua volta, noite a noite, junto à sua própria tarifa. O Hotelier Tools guarda as leituras, mostra quão recente é cada uma e diz-lhe onde está cada canal de venda face à sua tarifa base. Este guia explica o que mostra a página, como escolher os rivais que contam e como ler a paridade de canais.

## Defina primeiro o mercado

Os preços da concorrência só fazem sentido para o mercado certo. Nas definições de preços, escolha a sua cidade e os rivais reais: os hotéis com que um hóspede o compararia, não o bairro inteiro. Os rivais fixados são os que mais importam, porque mantêm o seu próprio peso na mediana.

## Leia a página

**Competitor Prices** (`/competitor-prices`) mostra o último preço recolhido para cada canal, cada hotel e cada noite de uma janela que escolher. Três coisas ajudam a lê-la:

- **Frescura.** Cada noite mostra quando foi lida pela última vez. Uma leitura da semana passada não é o mesmo que uma desta manhã.
- **Cobertura.** A página mostra que janelas têm dados, para ver uma lacuna antes de confiar na média.
- **As suas tarifas públicas.** Os seus preços do widget de reservas aparecem junto aos outros. Se o widget não responder a tempo, a página di-lo em vez de mostrar um número antigo.

## Atualize apenas o que está desatualizado

Uma atualização põe em fila uma recolha das noites mais antigas do que a sua definição de frescura. Responde de imediato e corre em segundo plano; acompanhe a tarefa na mesma página. Uma janela em que todas as noites estão frescas não volta a ser posta em fila a menos que o force. Se não tiver a certeza do tempo que uma atualização vai demorar, faça primeiro uma **simulação (dry run)**. Diz que noites seriam lidas e não envia nada.

::prompt{label="ChatGPT"}
Nas próximas 14 noites, onde estou mais de 10% acima da mediana dos meus concorrentes diretos?
::

## Escolha os rivais que contam

Cada concorrente direto pode ser ajustado:

- O **peso** de 0 a 5 controla quanto o hotel conta na mediana do mercado. Um hotel fixado começa em 3, e qualquer outro hotel comparável começa em 1. Um peso de 0 mantém o hotel na página sem o deixar mexer no seu preço.
- O **undercut** permite-lhe fixar um preço abaixo do preço OTA de um rival por um valor definido. O resultado termina sempre logo abaixo dele depois do arredondamento, e nunca abaixo do seu preço mínimo.
- **Unpin** remove um hotel e elimina com ele as suas definições.

Comece com três a cinco concorrentes reais. Uma lista longa de hotéis pouco comparáveis dá-lhe uma média que parece precisa mas não descreve os seus hóspedes.

## Leia a paridade de canais

Os hóspedes veem a sua tarifa em vários canais, e cada canal pode mostrar um preço diferente. A **paridade de canais** (`/competitor-prices/parity`) compara o seu preço em cada canal com a sua tarifa base do Little Hotelier, noite a noite até 28 noites a partir de hoje. Cada noite é uma de três coisas:

- **Paridade.** O canal mostra o mesmo preço que a sua tarifa base.
- **Desconto.** O canal mostra menos, por exemplo uma oferta móvel ou para membros.
- **Acréscimo.** O canal mostra mais.

Um desconto nem sempre é um erro. É um erro quando é maior do que o que planeou, ou quando um canal baixa discretamente o seu preço direto para o mesmo quarto. A paridade mostra-lhe qual dos casos é.

## O que fica sob o seu controlo

Os dados da concorrência informam as suas decisões. As recomendações vêm com a razão por trás de cada número, e nada é escrito no Little Hotelier até o confirmar, a menos que tenha ativado você mesmo o piloto automático. Leia primeiro as razões, sobretudo depois de uma grande mudança no mercado.

## Boas práticas

- Atualize antes de uma revisão de preços, não a cada hora.
- Verifique a frescura antes de agir sobre uma lacuna nos dados.
- Reveja a paridade semanalmente, porque um canal pode afastar-se da sua tarifa base sem nenhuma alteração do seu lado.
- Mantenha o seu preço mínimo realista, para que um undercut nunca venda abaixo do custo.

## Resumo

- Competitor Prices mostra preços noite a noite dos rivais que escolher, com uma data de frescura para cada noite.
- Uma atualização põe em fila apenas as noites desatualizadas, e uma simulação (dry run) mostra o que faria.
- Pesos de 0 a 5 decidem quanto cada concorrente move a mediana, e 0 mostra um hotel sem o contar.
- A paridade de canais compara cada canal com a sua tarifa base: paridade, desconto ou acréscimo, até 28 noites.
- Nada muda no Little Hotelier até confirmar uma recomendação.
