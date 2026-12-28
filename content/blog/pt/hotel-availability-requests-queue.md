---
title: "Um hóspede pediu datas que ainda não pode vender? Mantenha uma fila de pedidos de disponibilidade"
seoTitle: "Pedidos de disponibilidade no hotel: não perca nenhum"
description: "Os hóspedes pedem datas esgotadas ou sem preço e o e-mail perde-se. Mantenha um registo ou deixe uma fila verificar e avisá-los quando houver vaga."
date: 2026-11-05
updated: 2026-12-28
category: operations
tags: [disponibilidade, lista de espera, pedidos, little hotelier, pedidos de grupos, reserva direta]
keywords: [hospede pediu datas ainda nao disponiveis hotel, seguimento pedido disponibilidade hotel, modelo registo pedidos hotel, avisar hospede quando quarto disponivel, tarifas hotel ainda nao carregadas motor de reservas, pedido grupo quartos hotel esgotado, lista de espera hotel datas futuras, lista de espera little hotelier, como gerir pedidos de quartos hotel]
feature: waitlist
demoPath: /availability-watch
cover: /images/blog/demo/en/availability-queue-requests.webp
coverAlt: "Página Fila de disponibilidade no Hotelier Tools: o botão Adicionar à fila, o cartão Página pública da lista de espera marcado como aberto com a respetiva ligação e a secção Na fila com três pedidos ativos: Tom Walker (e-mail e WhatsApp, 1 quarto de qualquer tipo, 27 a 29 de novembro), Lena Fischer (1 Doble Superior, 18 a 21 de dezembro) e Viajes Ejemplo (agência), que pretende 3 Doble Estándar mais 1 Familiar 4 pax de 26 a 29 de março de 2027"
featured: true
faq:
  - q: "O que devo fazer quando um hóspede pede datas para as quais ainda não defini preços?"
    a: "Registe o pedido com as noites exatas, os quartos e o contacto, diga ao hóspede que lhe escreverá assim que as datas abrirem e consulte a lista sempre que carregar novas tarifas. Uma ferramenta como a fila de disponibilidade do Hotelier Tools faz essa verificação por si, a cada 3 horas por predefinição, e escreve ao hóspede quando encontra os quartos livres. Atenção: esta verificação conta quartos, não preços. Até abrir as datas, marque-as no Little Hotelier como fechadas à chegada (CTA) em todas as tarifas."
  - q: "Um pedido de disponibilidade reserva um quarto para o hóspede?"
    a: "Não. Nada fica reservado nem bloqueado. Quando os quartos ficam livres, o hóspede recebe uma mensagem com uma ligação de reserva e o quarto fica para quem reservar primeiro. Diga-o claramente em todas as respostas."
  - q: "Como sabe a fila que uma estadia está mesmo livre?"
    a: "Lê o inventário do Little Hotelier para cada noite da estadia e considera o número mais baixo. Um dia de chegada fechado à chegada, um dia de partida fechado à partida ou uma noite em falta no inventário contam como zero, pelo que «sem dados» nunca é lido como «livre». A estadia mínima, o preço e a caixa Close Channels não entram nesta conta."
  - q: "E se apenas alguns dos quartos pedidos por uma agência ficarem livres?"
    a: "Isso é uma correspondência parcial. Por predefinição, apenas o alojamento é avisado, uma vez, para poder telefonar à agência e oferecer o que está livre. O pedido mantém-se na fila até todos os quartos estarem livres."
  - q: "Um hóspede pode receber a mesma mensagem duas vezes?"
    a: "Não. Um pedido anuncia uma única vez que está livre tudo o que pediu e depois fecha. O Hotelier Tools também recusa colocar a mesma pessoa duas vezes na fila para as mesmas datas, quer o pedido venha do painel, de um assistente, da API ou da página pública."
  - q: "O Hotelier Tools faz parte do Little Hotelier?"
    a: "Não. O Hotelier Tools é uma ferramenta independente, sem afiliação nem aval da SiteMinder ou do Little Hotelier. Lê a disponibilidade com o acesso do próprio hotel ao Little Hotelier e nunca cria nem altera reservas a partir da fila."
---

Se o seu hotel ou B&B usa o Little Hotelier e um hóspede pede datas que hoje não pode vender (esgotadas, fechadas ou ainda sem preço), registe o pedido com as noites exatas, os quartos e o contacto, e consulte essa lista sempre que algo mudar. A forma mais rápida é usar uma fila que verifica o Little Hotelier por si: a **Fila de disponibilidade** do Hotelier Tools revê todos os pedidos a cada 3 horas e envia ao hóspede uma única mensagem, com uma ligação de reserva, quando encontra livres todas as noites pedidas.

## Porque se perdem os pedidos de disponibilidade?

Porque a pergunta fica num sítio e a resposta aparece noutro, semanas depois. Os casos habituais:

- **O e-mail ou o WhatsApp fica enterrado.** «Tem um duplo para a primeira semana de agosto?» chega em março. Quando há quartos livres, a mensagem está 400 e-mails abaixo e já ninguém se lembra de quem perguntou.
- **As datas ainda não têm tarifas.** Ainda não carregou os preços do próximo verão, pelo que o motor de reservas não mostra nada e o hóspede escreve-lhe. Responde «avisamos assim que abrirmos» e depois carrega as tarifas numa tarde agitada.
- **As datas estão esgotadas.** Um cancelamento liberta um quarto na terça-feira às 10:00. O hóspede que perguntou em janeiro nunca chega a saber e uma OTA volta a vendê-lo.
- **Uma agência quer vários quartos.** Três duplos e um familiar para o fim de semana da Páscoa. Tem dois duplos. É um «não» ou um telefonema?
- **Parte do pedido torna-se possível.** Duas das três noites ficam livres, ou um dos dois quartos. Ninguém verifica à mão todas as noites de todos os pedidos.

Cada um destes casos é uma reserva direta que já estava na sua caixa de entrada.

## Como acompanhar pedidos de disponibilidade à mão?

Um registo simples funciona se alguém o mantiver atualizado. Uma linha por pedido:

| O que registar | Porquê |
|---|---|
| Data do pedido e meio (e-mail, WhatsApp, telefone) | Para poder encontrar a mensagem original |
| Nome, e-mail e telefone com indicativo do país | Para poder responder pelo mesmo canal usado pelo hóspede |
| Primeira noite e dia de partida | Uma estadia precisa de todas as noites, não apenas da primeira |
| Quartos e tipos de quarto, por tipo para grupos | «3 duplos + 1 familiar» não é o mesmo que «4 quartos» |
| Motivo pelo qual não pôde vender | Esgotado, fechado ou sem tarifas: cada caso indica quando voltar a verificar |
| Estado e data | Em espera, oferecido, reservado, desistiu |

**Quando consultar:**

- **Sempre que carregar ou abrir tarifas.** No Little Hotelier define tarifas e fecha ou abre datas em **Front Desk > Inventory**, uma a uma ou com **Bulk Update** ([centro de ajuda do Little Hotelier](https://helpcentre.littlehotelier.com/en/articles/8673827-front-desk-manage-rates-availability-and-restrictions-in-the-inventory-grid), à data de novembro de 2026). Filtre o seu registo pelas datas que acabou de abrir.
- **Sempre que chega um cancelamento** para datas presentes no registo.
- **Uma vez por semana**, para fechar pedidos cujas datas já passaram.

**Como responder:** envie ao hóspede uma ligação de reserva direta para as datas exatas, diga claramente que nada está bloqueado e defina um prazo se estiver a oferecer o quarto a várias pessoas. Se trabalha no Gmail, uma etiqueta como «Pedidos de disponibilidade» mantém os e-mails originais juntos ([Ajuda do Gmail](https://support.google.com/mail/answer/118708)).

O ponto fraco continua a ser humano: alguém tem de comparar cada noite de cada linha com o inventário e lembrar-se de o fazer.

## A forma rápida: a fila de disponibilidade do Hotelier Tools

A **Fila de disponibilidade** (`/availability-watch`, beta) guarda a lista e faz as verificações. Adiciona uma estadia uma vez. Uma tarefa agendada lê o Little Hotelier para toda a fila e, quando encontra os quartos livres em todas as noites, avisa o hóspede, o alojamento ou ambos por e-mail ou WhatsApp. Nada fica reservado nem bloqueado, e a mensagem diz isso mesmo.

1. Abra **Fila de disponibilidade** e preencha **Adicionar uma estadia a vigiar**: as noites, **Quartos necessários** e **Tipos de quarto**. Para uma agência, marque **Quantidades diferentes por tipo de quarto**. Estas datas ainda não estão à venda? Antes de as adicionar, feche-as à chegada (**CTA**) no Little Hotelier: a razão está explicada mais abaixo.
2. Em **Avisar o hóspede** e **Avisar o alojamento**, escolha os canais e quando cada um deve ser avisado.
3. Clique em **Adicionar à fila**.
4. Veja o cartão **Verificações da fila**. Em contas com acesso ao Little Hotelier, a tarefa é configurada automaticamente a cada 3 horas, dia e noite. Se disser **Ainda não configurado**, prima **Verificar a cada 3 horas**. Para outro horário, prima **Alterar** (ou **Escolher**, se ainda não houver tarefa); a frequência máxima permitida é a cada 20 minutos. Se alguém a pausar ou eliminar, nada é verificado.

O passo a passo para datas esgotadas e cancelamentos está no guia complementar, [como gerir uma lista de espera para datas esgotadas](/blog/hotel-waitlist-sold-out-dates). Para as datas mais procuradas, com respostas já redigidas, veja [agosto, Páscoa e fins de semana prolongados](/blog/hotel-waitlist-august-easter-long-weekends). Este guia explica como a fila decide e como os pedidos entram nela.

::screenshot{src="/images/blog/demo/en/availability-queue-requests.webp" alt="Página Fila de disponibilidade: o botão Adicionar à fila, o cartão Página pública da lista de espera marcado como aberto com o respetivo endereço e a secção Na fila com três entradas ativas: Tom Walker por e-mail e WhatsApp para 1 quarto de qualquer tipo, de 27 a 29 de novembro de 2026, e Lena Fischer para 1 Doble Superior, de 18 a 21 de dezembro de 2026, ambos marcados como ainda não verificados; e Viajes Ejemplo (agência) para 3 Doble Estándar mais 1 Familiar 4 pax, de 26 a 29 de março de 2027" caption="Uma única lista para todos os pedidos: um hóspede individual, uma consulta por WhatsApp e um grupo de agência com meses de antecedência." path="/availability-watch"}
::

### Como decide a fila que uma estadia está livre?

- **Manda a noite com menos quartos.** Um tipo de quarto com quatro livres na sexta-feira e nenhum no sábado não permite vender uma estadia de sexta a domingo. A fila usa o valor mais baixo entre todas as noites, que é o que pode realmente vender.
- **Fechado à chegada e fechado à partida contam como esgotado.** Um dia de chegada fechado à chegada, um dia de partida fechado à partida ou uma noite em falta no inventário contam como zero, mesmo que o número de quartos indique o contrário. «Sem dados» nunca é lido como «livre».
- **A estadia mínima não conta.** Para a estadia exata, a fila olha para os quartos e para os dias de chegada e partida, não para o número mínimo de noites. Se alguém pedir uma noite e a sua tarifa exigir duas, pode receber a mensagem e depois não conseguir reservar no seu site. Introduza a estadia com as noites que vende de facto.
- **O preço e Close Channels também não contam.** A fila não verifica se a noite tem tarifa nem olha para a caixa **Close Channels** do Little Hotelier. Uma noite fechada apenas dessa forma, com quartos por vender, pode ser lida como livre.
- **Para datas sem preço, use CTA.** Marque as noites da próxima época como fechadas à chegada (**CTA**), em todas as tarifas de cada quarto, até ter os seus preços definidos, e quem pedir chegada em agosto ficará à espera na fila. A primeira verificação depois de carregar os preços e retirar essa marca encontra os quartos livres e o hóspede é avisado sem que o alojamento tenha de procurar nada.
- **Uma única verificação para toda a fila.** Todos os pedidos em espera são verificados em cada execução, pelo que dois hóspedes à espera da mesma noite ficam a saber do mesmo cancelamento ao mesmo tempo. O Little Hotelier é lido uma vez por data de chegada, não uma vez por pedido.
- **Avisa apenas uma vez.** Quando um pedido é anunciado como disponível, fecha. A disponibilidade vai e vem, e um hóspede não deve receber uma mensagem em cada verificação sobre o mesmo quarto.
- **Uma estadia que já começou é retirada da fila** e nada é enviado.

### Quem recebe o quê: disponível, parcial ou prestes a expirar

Em **Avisá-los quando** (o hóspede) e **Avisar-nos quando** (o alojamento), escolhe que situações cada um quer receber:

| Situação | Etiqueta no formulário | Quem é avisado por predefinição |
|---|---|---|
| **Disponível**: todos os quartos pedidos podem ser reservados em todas as noites | **Está livre tudo o que pediu** | O hóspede e o alojamento. O pedido fecha. |
| **Parcial**: algo ficou livre, mas menos quartos do que o pedido | **Ficaram livres alguns quartos, mas não todos** | Apenas o alojamento. É assunto para telefonema, não para e-mail automático. |
| **Prestes a expirar**: a estadia começa em menos de 48 horas e nada foi encontrado | **Prestes a expirar sem nada encontrado** | Apenas o alojamento. A última oportunidade para oferecer uma alternativa. |
| **Datas parecidas**: o pedido continua esgotado, mas há outra estadia livre que partilha pelo menos uma noite | **Há datas parecidas livres** | O alojamento, e apenas se ativar esta opção. O hóspede, se também a tiver pedido. |
| **Outro quarto**: o tipo pedido está esgotado, mas há outro livre nas mesmas noites | **Há outro tipo de quarto livre** | Igual ao caso anterior. |

Apenas a primeira situação fecha o pedido. As duas últimas estão desativadas até as ligar em **Datas e quartos parecidos** (`/availability-watch/settings`), e cada sugestão é enviada uma única vez.

Uma correspondência parcial que não muda é comunicada uma vez, não em todas as verificações, e o pedido continua à espera até todos os quartos estarem livres. É o caso das agências.

Um exemplo com valores inventados: a Viajes Ejemplo pede três duplos a 90 € e um familiar a 140 €, de 26 a 29 de março de 2027. São 410 € por noite e 1230 € pelas três noites. Numa terça-feira, ficam livres dois duplos. A agência não recebe um e-mail com o qual não pode fazer nada; o alojamento recebe: **Disponibilidade parcial**. Telefona, oferece os dois duplos (540 € pelas três noites) e o pedido continua na fila caso o resto apareça. Mas tenha atenção: se a agência ficar com os dois duplos, edite o registo para deixar apenas o que ainda falta. Caso contrário, continuará à espera de quatro quartos para quem agora só precisa de dois.

### E-mail ou WhatsApp, para o hóspede e para si

O hóspede pode ser avisado por e-mail, WhatsApp ou ambos, e o alojamento nos seus próprios canais. As mensagens de WhatsApp saem do seu número ligado ([WhatsApp com o Little Hotelier](/blog/whatsapp-little-hotelier)); o número de telefone tem de incluir o indicativo do país e o Hotelier Tools nunca inventa um. Deixe **Email do alojamento** vazio para usar o endereço de notificações da sua conta. O e-mail para o hóspede é escrito no idioma escolhido em **Idioma do hóspede** e, se estiver livre tudo o que pediu, inclui uma ligação de reserva direta com as datas e o número de quartos já preenchidos (precisa de uma página de reservas). Inclui também uma frase fixa a indicar que a verificação corre a cada 3 horas e que a lista é recente: essa frase não muda mesmo que verifique com mais frequência. O **Histórico** (`/availability-watch/history`) guarda a mensagem exata enviada por cada pedido.

::screenshot{src="/images/blog/demo/en/availability-queue-history.webp" alt="Página Histórico da lista de espera: contadores de 1 Cumprido, 1 Expirado, 1 Cancelado e 3 Com mensagem, seguidos das entradas fechadas: Pierre Dubois, cumprido, um quarto ficou livre e foi anunciado (AVAILABLE Doble Superior ×3, avisou hóspede/email, hotel/email) com um botão para ver o que foi enviado; Lucas Moreau, expirado porque a estadia começou antes de algo ficar livre; Sean Murphy, cancelado pelo alojamento porque o hóspede reservou outras datas por telefone" caption="Todos os pedidos fechados ficam registados, com a mensagem exata que o hóspede recebeu." path="/availability-watch/history"}
::

### Pedidos que chegam à caixa de entrada

Os assistentes de IA ([Chat de IA](/blog/ai-assistant-hotel-front-desk), beta, e o assistente da Caixa de entrada, alfa) sabem quando o alojamento usa a fila. Quando um hóspede pede datas e o motor de reservas não encontra nada para vender, o assistente propõe a lista de espera na mesma resposta em vez de ficar pelo «sem disponibilidade». Primeiro verifica se essa pessoa já está em espera, por e-mail ou telefone, e nunca a adiciona duas vezes para as mesmas datas. O pedido aparece como um cartão que confirma, com o hóspede, a estadia, os quartos e quem será avisado. Se apenas alguns quartos puderem ser reservados, oferece esses com o respetivo preço e sugere a fila para o resto. Mais detalhes em [respostas de IA a mensagens de hóspedes](/blog/ai-replies-guest-messages).

## Deixe os hóspedes pedir no seu site: a página pública da lista de espera

A **Página pública da lista de espera** (`/availability-watch/public`) permite que os hóspedes se inscrevam sozinhos. Está desativada até ligar **Página aberta**, e **Pedir aos hóspedes que confirmem o email (dupla confirmação)** está ativo por predefinição: um pedido só entra na fila quando o hóspede confirma a partir de um e-mail. Pode abri-la para **Qualquer estadia futura** ou **Só estadias dentro destas datas**.

**Reservável agora: reserve já, não espere.** Quando um hóspede escolhe uma estadia, o formulário verifica a sua página pública de reservas (não entra na sua conta Little Hotelier) para essas datas e esse número de hóspedes. Se houver quartos livres, mostra os preços já com o seu código promocional direto aplicado e um botão **Reservar agora**, sem colocar essa estadia na lista de espera. Se restarem apenas outros tipos de quarto ou menos quartos, mostra-os e permite ao hóspede inscrever-se para o resto. Se não conseguir ler esses preços, avisa e o hóspede pode inscrever-se na mesma.

::screenshot{src="/images/blog/demo/en/availability-queue-bookable-now.webp" alt="Formulário público da lista de espera para 18 a 21 de dezembro de 2026, 1 quarto para 2 adultos: uma caixa verde indicando que já é possível reservar estas datas agora, com Dormitorio 6 camas mixto, Doble Estándar, Doble Superior e Familiar 4 pax, os quartos restantes, preços riscados e totais com desconto por tarifa, a nota sobre o código de desconto direto DEMOSOL e o botão Reservar agora" caption="Se as datas já puderem ser reservadas, o hóspede vê o seu preço direto e reserva em vez de ficar à espera." path="/waitlist"}
::

Pode desativar esta verificação em **Quando há um quarto livre agora**. No mesmo cartão pode remover a ligação **Reservar no nosso site**. As restantes opções determinam o que os hóspedes veem:

- **Aspeto da sua página de reservas:** cole o seu endereço direct-book.com e prima **Importar**. Aqui escolhe se mostra fotos e descrições dos quartos.
- **Avisos de chegada e partida:** a página avisa, mas nunca recusa, quando um hóspede escolhe um dia que costuma fechar à chegada ou à partida, e sugere datas que funcionam.
- **Faixa pública e ocupação:** por predefinição, mostra apenas um aviso de estado para os próximos dias, como **Esgotado** ou **Disponibilidade limitada**. Números e percentagens vêm desativados. Pense bem antes de os ligar: qualquer pessoa os pode ver, incluindo a concorrência.

O tema, as cores, a faixa, o nome, a morada, os contactos e as ligações de mapa estão noutro sítio, em **Definições do site público** (`/settings/guest-profile`), porque são partilhados por todas as suas páginas para hóspedes. Cada dado pode vir **Da ficha do alojamento**, ter um **Valor próprio para esta página** ou ficar em **Não mostrar**. Os endereços de início de sessão nunca são mostrados aos hóspedes.

::screenshot{src="/images/blog/demo/en/availability-queue-public-settings.webp" alt="Definições da Página pública da lista de espera: o cartão Quando há um quarto livre agora com a verificação no motor de reservas e a ligação Reservar no nosso site ativas, e o código promocional direto DEMOSOL com a sua ligação de reserva; abaixo, o cartão Aspeto da sua página de reservas com um campo para o endereço direct-book.com e o botão Importar, ainda sem nada importado" caption="Primeiro verifica-se o motor de reservas; mais abaixo, a página adota o aspeto da sua página de reservas." path="/availability-watch/public"}
::

### Partilhe uma ligação pré-preenchida ou incorpore o formulário

**Partilhar e incorporar** (`/availability-watch/embed`) gera duas coisas para copiar. Uma **Ligação** que preenche o formulário, usando os mesmos nomes de parâmetros da sua página de reservas (`checkInDate`, `checkOutDate`, `items[0][adults]`, `promocode`, `locale`), para poder responder a uma consulta com uma ligação que já traz as datas do hóspede. E uma **Moldura para o seu site**: um `<iframe>` a largura total ou com 480, 640 ou 800 px, com pré-visualização. Apenas esta página pública pode ser incorporada noutros sites; o resto do painel não pode.

::screenshot{src="/images/blog/demo/en/availability-queue-embed.webp" alt="Página Partilhar e incorporar: campos que a ligação preenche com noites, quartos, adultos, crianças, tipo de quarto opcional, idioma definido como o do próprio hóspede e código promocional com DEMOSOL, e o cartão Ligação com o endereço da lista de espera e botões para copiar e abrir" caption="Responda a uma consulta com uma ligação que já inclui as datas do hóspede." path="/availability-watch/embed"}
::

## A fila alimenta os seus preços

Pessoas à espera de uma noite são procura. Nos preços dinâmicos do Hotelier Tools (alfa), cada pedido em espera sobe a recomendação de preço dessa noite em 3%, até um máximo de 12% por noite, apenas para os tipos de quarto pedidos, e o mesmo hóspede conta uma única vez. Pode alterar ou desativar isto nas regras de preços (`/pricing/settings/rules`): **Subir por cada hóspede na lista de espera** e **Nunca subir pela lista de espera mais do que**. Veja [preços dinâmicos para pequenos hotéis](/blog/dynamic-pricing-little-hotelier).

## Para programadores: MCP e REST

As ferramentas MCP (`availability_watch_list`, `_add`, `_update`, `_cancel`, `_check_now`, `_schedule`, `_set_schedule`, além de `list_room_types`) e a API REST (`/api/v1/availability-watch`) fazem o mesmo, com a mesma verificação de duplicados. Verificar a fila envia mensagens reais, pelo que o Chat de IA pede confirmação antes de o fazer. Veja [o guia da API do Little Hotelier](/blog/little-hotelier-api) e [como ligar o Claude ao Little Hotelier](/blog/connect-claude-to-little-hotelier).

## O que a fila não faz

- **Não bloqueia nem reserva nada.** O quarto fica para quem reservar primeiro, em qualquer canal.
- **Não cria reservas** nem altera nada no Little Hotelier.
- **Só é tão rápida quanto o seu agendamento.** Com a verificação normal, uma mensagem pode demorar horas. Na época alta, reduza para cada 20 ou 30 minutos.
- **Não funciona por ordem de chegada.** Avisa todos os que correspondem na mesma verificação. Se quiser respeitar uma ordem, configure para avisar apenas o alojamento e faça os telefonemas por si.
- **Vê o que o Little Hotelier mostra.** Se a leitura do inventário devolver tarifas mas sem contagem de quartos, a página indica **O Little Hotelier não está a devolver o número de quartos** em vez de tratar as datas como esgotadas.
- **Não olha para preços nem para estadia mínima.** Antes de colocar na fila datas que ainda não está a vender, reveja o truque do **CTA** acima.

::demo-cta{path="/availability-watch"}
::

Tudo o que a fila faz está na [página da lista de espera](/tools/bot/waitlist). Pode começar a usar o Hotelier Tools **grátis, sem cartão**: [crie a sua conta](https://dashboard.hotelier.tools/register) ou veja primeiro a [demonstração aberta](https://demo.hotelier.tools), sem necessidade de registo.

::callout{type="info" title="Ferramenta independente"}
O Hotelier Tools não faz parte da SiteMinder nem do Little Hotelier, nem é aprovado por estas empresas. Lê a disponibilidade com o acesso do próprio hotel ao Little Hotelier e nunca cria nem altera reservas a partir da fila.
::

Veja também: [o que responder em agosto, na Páscoa e nos fins de semana prolongados](/blog/hotel-waitlist-august-easter-long-weekends), [CTA, CTD, estadia mínima e fecho de vendas](/blog/little-hotelier-cta-ctd-stop-sell), [um endereço de e-mail do hotel para faturas de fornecedores](/blog/hotel-email-address), [códigos promocionais no Little Hotelier](/blog/little-hotelier-promo-codes).

## Resumo

- Os pedidos perdem-se porque a pergunta chega muito antes da resposta: mensagens enterradas, datas sem preço, noites esgotadas, pedidos de grupos e correspondências parciais.
- À mão: anote as noites, os quartos por tipo, o contacto e o motivo pelo qual não pôde vender, e consulte a lista sempre que carregar tarifas ou receber um cancelamento.
- A **Fila de disponibilidade** do Hotelier Tools (beta) verifica todos os pedidos num único agendamento, a cada 3 horas por predefinição, conta noites sem dados e chegadas fechadas como esgotadas e avisa o hóspede uma única vez, com uma ligação de reserva.
- Por predefinição, as correspondências parciais e os pedidos prestes a expirar vão apenas para o alojamento; quando tudo está livre, ambos são avisados.
- Os hóspedes podem inscrever-se numa página pública que, se as datas já puderem ser reservadas, oferece primeiro a reserva direta. Nada fica bloqueado.
