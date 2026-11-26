---
title: "Camas extra e berços para o Little Hotelier: saiba quem precisa de uma antes de chegar"
seoTitle: "Camas extra e berços no Little Hotelier (Automático, 2026)"
description: "Encontre todas as chegadas que precisam de cama extra ou berço no Little Hotelier, veja que tipos de quarto ficam curtos e avise a receção e o hóspede a tempo."
date: 2026-11-25
category: operations
tags: [camas extra, berços, little hotelier, receção, quartos, chegadas]
keywords: [cama extra little hotelier, berço little hotelier, gestão de camas extra hotel, pedido de berço hotel, capacidade de camas extra quarto hotel, crianças na cama hotel contagem, lembrete de cama extra hotel, capacidade do quarto little hotelier]
feature: automations
demoPath: /extra-beds/upcoming
cover: /images/blog/demo/en/extra-beds-upcoming.webp
coverAlt: "Próximas chegadas no Hotelier Tools que precisam de cama extra ou berço, listadas por data com o tipo de quarto e o número de camas extra"
faq:
  - q: "Como decide o sistema que uma estadia precisa de uma cama extra?"
    a: "Compara os hóspedes da reserva com as camas que cada tipo de quarto inclui. As crianças que partilham a cama e os bebés que precisam de berço são contados da forma que definir nas definições de camas extra."
  - q: "E se não se souber o número de camas do quarto?"
    a: "A chegada é listada à parte, como uma chegada cujas camas do quarto não se conhecem. Nunca se adivinha. Introduza o número de camas desse tipo de quarto, ou deixe o Hotelier Tools ler de novo os tipos de quarto do Little Hotelier."
  - q: "Quem é avisado das camas extra?"
    a: "As pessoas que escolher nas definições, pelos canais que escolher, segundo o calendário da tarefa notifyExtraBeds. Os destinatários têm de ser endereços seus, e um número de WhatsApp tem de estar em formato internacional."
  - q: "Isto altera alguma coisa no Little Hotelier?"
    a: "Não. Ler os tipos de quarto e as próximas chegadas não altera nada no Little Hotelier, e os avisos só vão para a sua equipa ou para os seus próprios endereços."
  - q: "O que acontece quando o início de sessão no Little Hotelier está em pausa?"
    a: "A leitura dos quartos é recusada com uma mensagem clara, e não se tenta nada. Corrija o início de sessão no Little Hotelier e depois leia de novo os tipos de quarto."
---

As camas extra e os berços são uma das surpresas mais comuns na receção. Uma família reserva um duplo standard, a reserva tem três hóspedes e ninguém preparou uma cama. Este guia mostra como o Hotelier Tools encontra as chegadas que precisam de uma cama extra ou de um berço, avisa as pessoas que preparam o quarto e o que fazer quando o tipo de quarto não diz quantas camas tem.

## O que conta como cama extra ou berço

O Little Hotelier guarda os hóspedes de uma reserva, mas nem sempre a cama que um tipo de quarto realmente tem. O Hotelier Tools calcula-o com duas regras que você define:

- **Crianças numa cama.** Uma criança que partilha cama é contada como um hóspede que precisa de lugar, pelo que um quarto com dois hóspedes incluídos e uma criança passa a ser uma estadia com cama extra.
- **Bebés num berço.** Um bebé que precisa de berço é listado à parte, para a receção poder preparar um mesmo quando o quarto tem camas suficientes.

Cada tipo de quarto tem o seu próprio número de camas: os hóspedes que o Little Hotelier inclui e o número que a sua propriedade introduziu quando é diferente. A página de definições mostra ambos, para ver de onde vem o número de cada tipo de quarto.

## Veja as chegadas que precisam de uma

**Próximas** (`/extra-beds/upcoming`) lista as chegadas que precisam de cama extra ou berço, desde hoje até uma data à sua escolha. Por defeito são os próximos 14 dias e o máximo é 31. Cada linha mostra a data de chegada, o quarto, os hóspedes e o que é necessário. Uma lista separada mostra as chegadas cujas camas do quarto não se conhecem, para que nada seja adivinhado.

::callout{type="tip" title="Veja primeiro as desconhecidas"}
Uma chegada cujas camas do quarto são desconhecidas não é um erro. Significa que o tipo de quarto ainda não tem número de camas. Preencha esse tipo de quarto uma vez e todas as chegadas futuras desse quarto ficam decididas automaticamente.
::

## Avise a equipa a tempo

A tarefa **notifyExtraBeds** envia o aviso às pessoas que escolher, segundo o calendário que definir. Também regista quando correu pela última vez, para ver que a equipa foi avisada. Você escolhe:

- quem recebe o aviso, apenas entre os seus próprios endereços,
- os canais, como email ou WhatsApp; um número de WhatsApp tem de estar em formato internacional.

Compare o aviso com a página de próximas chegadas nas primeiras execuções, para saber que ambos coincidem na sua propriedade.

## Mantenha os tipos de quarto corretos

A página de tipos de quarto do Little Hotelier inclui um número de hóspedes e um máximo para cada quarto. O Hotelier Tools lê essa página quando lho pede, e a tarefa notifyExtraBeds faz o mesmo em cada execução. Se alterar um quarto no Little Hotelier, leia de novo os tipos de quarto para que a decisão use os números novos. Se precisar de um número diferente para as regras da sua casa, introduza-o no tipo de quarto. Também pode enviar um `null` explícito para voltar ao número do Little Hotelier.

Algumas definições são recusadas em vez de corrigidas em silêncio: um número fora do intervalo, um endereço que não é seu ou um número de WhatsApp sem o prefixo internacional. A mensagem diz o que mudar, por isso nunca fica com um valor errado e calado.

## Quando o início de sessão no Little Hotelier está em pausa

Se o Little Hotelier pausar o início de sessão após falhas de login, o Hotelier Tools di-lo e nem sequer tenta a leitura. Corrija primeiro o início de sessão no Little Hotelier e depois leia de novo os tipos de quarto.

## Lista de verificação prática

- Defina uma vez o número de camas de cada tipo de quarto e reveja-o depois de uma renovação.
- Decida quem recebe o aviso e com quanta antecedência olha.
- Mantenha aberta a lista de próximas chegadas no turno da manhã durante a primeira semana.
- Para uma família com um bebé, confirme o berço com o hóspede; o aviso é um lembrete, não uma reserva.

## Resumo

- A lista de próximas chegadas mostra todas as que precisam de cama extra ou berço, com uma lista separada para camas de quarto desconhecidas.
- As crianças que partilham cama e os bebés que precisam de berço são contados pelas regras que definir.
- A tarefa notifyExtraBeds avisa a sua equipa no calendário, pelos canais que escolher.
- Nada muda no Little Hotelier; os avisos vão para os seus próprios endereços.
- Um início de sessão em pausa interrompe a leitura dos quartos com uma mensagem clara. Corrija o início de sessão e depois leia de novo os tipos de quarto.
