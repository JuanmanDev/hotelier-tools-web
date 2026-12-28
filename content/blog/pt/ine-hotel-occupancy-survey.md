---
title: "Inquérito de ocupação hoteleira do INE (Espanha): como preencher a partir do Little Hotelier"
seoTitle: "Inquérito de ocupação do INE no Little Hotelier (Espanha)"
description: "Inquérito hoteleiro do INE (Espanha) com o Little Hotelier: o que pede, de onde vem a província, porque rejeita uma só semana e quando enviar."
date: 2026-10-03
updated: 2026-12-28
category: compliance
tags: [ine, espanha, conformidade, relatórios, little hotelier]
keywords: [inquérito ocupação hoteleira ine, inquérito ine espanha hotel, encuesta ocupacion hotelera ine, iria inquérito ine, inquérito ine obrigatório, multa inquérito ine, iria rejeita ficheiro xml, little hotelier província hóspede]
feature: ine-reports
demoPath: /reports/guest-origins
cover: /images/blog/demo/en/ine-guest-origins-report.webp
coverAlt: "Estatísticas de origem dos hóspedes (o relatório do INE) no Hotelier Tools de 27 de setembro a 3 de outubro de 2026: 8 chegadas, 24 dormidas, 3,4 hóspedes por dia e 3 com dados em falta, acima dos separadores Resumo diário, Por origem, Quartos, ADR por cliente e Qualidade dos dados"
faq:
  - q: "O inquérito de ocupação do INE é obrigatório para um pequeno hostal (pensão espanhola) ou alojamento em Espanha?"
    a: "Sim, se o INE (Instituto Nacional de Estatística de Espanha) selecionou o seu estabelecimento. O inquérito abrange todos os estabelecimentos hoteleiros em Espanha, incluindo hostales e pensiones, e o questionário do INE indica que a resposta é obrigatória. Se recebeu uma carta ou um e-mail do INE com um número de ordem e uma palavra-passe, tem de responder."
  - q: "Qual é o valor da multa por não responder ao inquérito do INE?"
    a: "A lei da função estatística pública de Espanha prevê de 60,11 € a 300,51 € para infrações leves, de 300,52 € a 3.005,06 € para infrações graves e de 3.005,07 € a 30.050,61 € para infrações muito graves. Responder fora de prazo ou não responder é uma infração leve se não causar prejuízo grave à estatística. Enviar dados falsos ou recusar repetidamente é uma infração muito grave."
  - q: "O inquérito do INE usa a nacionalidade do hóspede ou o local de residência?"
    a: "O local de residência. Precisa do país de residência de cada hóspede e, para quem reside em Espanha, também da província. Um cidadão alemão que vive em Valência conta como residente em Valência."
  - q: "É possível enviar ao INE apenas a semana que ele pede?"
    a: "No formulário web do IRIA, sim: introduz apenas esses dias. Num ficheiro XML, não: o INE explica que o XML inclui os dias do mês e que uma semana isolada é rejeitada. O Hotelier Tools prepara o ficheiro desde o dia 1 até ao último dia pedido no e-mail. Ainda não temos um comprovativo do INE para um XML desse tipo; para o formulário web, já temos."
  - q: "O que fazer com a reserva de alguém que nunca apareceu?"
    a: "Não faça o check-in. Cancele a reserva no Little Hotelier, se for o caso, ou prima «Não chegou» junto à mesma no relatório do Hotelier Tools. A reserva não soma viajantes nem noites e deixa de bloquear o relatório."
  - q: "Funciona para apartamentos turísticos ou casas rurais?"
    a: "Apartamentos, parques de campismo, casas rurais e albergues respondem aos seus próprios questionários do INE. O Hotelier Tools gera o inquérito de ocupação hoteleira (EOH) para estabelecimentos de tipo hoteleiro: hotéis, hostales e pensiones."
---

Se o seu pequeno hotel ou alojamento em Espanha usa o Little Hotelier e o INE (Instituto Nacional de Estatística de Espanha) o selecionou para o inquérito de ocupação, tem de responder — e quase todos os números já estão nas suas reservas. Pode introduzi-los à mão no **IRIA**, o portal web do INE, ou enviar um ficheiro XML, que o Hotelier Tools prepara e verifica a partir dessas reservas.

Este guia, pensado para hotéis em Espanha, explica o que o INE pede e dedica a maior parte da atenção aos três pontos onde é mais fácil ficar bloqueado: a província que ninguém apontou, o ficheiro que só traz a semana pedida e a reserva de quem nunca chegou.

::callout{type="info" title="Última verificação"}
Verificámos o enquadramento legal, o questionário e o comportamento do ficheiro XML em dezembro de 2026 junto do BOE (Boletim Oficial do Estado espanhol), da [metodologia do inquérito hoteleiro de 2025 do INE](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf) e do respetivo [questionário hoteleiro](https://www.ine.es/daco/daco42/ocuphotel/eohxml_20.pdf) (ambos em espanhol). A carta ou o e-mail que o INE lhe envia tem sempre a última palavra sobre datas e prazos.
::

## O que é o inquérito de ocupação hoteleira do INE?

O nome oficial é **Encuesta de Ocupación en Alojamientos Turísticos** (inquérito de ocupação em alojamentos turísticos). A parte hoteleira é a **Encuesta de Ocupación Hotelera (EOH)**. O INE usa-o para publicar mensalmente dados sobre viajantes, dormidas, ocupação e emprego hoteleiro em Espanha.

Abrange todos os *establecimientos hoteleros* (estabelecimentos hoteleiros): hotel, aparthotel, motel, **hostal**, **pensión**, fonda e casa de hóspedes. Apartamentos turísticos, parques de campismo, turismo rural e albergues (*albergues*) têm os seus próprios questionários ([INE: estatísticas de hotelaria e turismo](https://www.ine.es/dyngs/INEbase/en/categoria.htm?c=Estadistica_P&cid=1254735576863)).

### Quem tem de responder?

Não são todos os hotéis. O INE seleciona uma amostra aleatória por província, categoria e dimensão. Os hotéis de cinco estrelas e os maiores de cada grupo entram sempre. Um hotel selecionado costuma permanecer na amostra durante quatro anos ([metodologia, secção 6](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf)).

Se for selecionado, o INE escreve-lhe com um **número de ordem** (o «NOrden») e uma palavra-passe para o portal. Essa mensagem é o sinal de que o inquérito passou a aplicar-se ao seu estabelecimento.

## O inquérito do INE é obrigatório? Qual é a multa?

Sim, a partir do momento em que é selecionado. A lei da função estatística pública de Espanha (Ley 12/1989, LFEP) determina que os inquiridos devem responder «de forma verdadeira, exata, completa e dentro do prazo» (artigo 10.4; o questionário do INE ainda cita o 10.2, a numeração antiga). Estas são as multas previstas no artigo 51:

| Infração | Exemplo na lei | Multa |
|---|---|---|
| Leve | Dados fora de prazo, em falta ou incompletos, sem prejuízo grave | 60,11 € a 300,51 € |
| Grave | O mesmo, com prejuízo grave para a estatística | 300,52 € a 3.005,06 € |
| Muito grave | Dados falsos ou recusa reiterada | 3.005,07 € a 30.050,61 € |

Os exemplos vêm do artigo 50. Pode consultá-los na [Ley 12/1989 (BOE, em espanhol)](https://www.boe.es/buscar/act.php?id=BOE-A-1989-10767). As respostas estão protegidas pelo segredo estatístico (artigo 13).

## Que dados pede o inquérito do INE?

| O que o INE pede (termo em espanhol) | O que declara | Onde o encontra |
|---|---|---|
| *Viajeros entrados* | Hóspedes que chegam, por local de residência | Reservas e moradas dos hóspedes |
| *Pernoctaciones* | Dormidas, por local de residência | Datas da estadia e número de hóspedes |
| *Habitaciones ocupadas* | Quartos ocupados (uso duplo ou individual) | Atribuição de quartos |
| *Camas supletorias* | Camas suplementares e berços usados | Registos internos do hotel |
| *Personal ocupado* | Pessoal não remunerado, remunerado fixo e eventual | Folha de salários, não no Little Hotelier |
| *ADR por tipo de cliente* | Tarifa média diária e quota de quartos por tipo de cliente | Tarifas e canal de reserva |

Dois pormenores onde é fácil falhar:

- **O ADR (tarifa média diária) tem regras estritas.** O INE pede a tarifa de um quarto duplo, só alojamento, com comissões incluídas e sem IVA.
- **Os berços contam como camas suplementares.** Declare-os, caso contrário as dormidas podem ultrapassar o número de camas do estabelecimento.

O inquérito não pede nomes nem números de identificação. Os boletins de alojamento enviados à polícia são uma obrigação separada em Espanha: veja [SES.Hospedajes com o Little Hotelier](/blog/ses-hospedajes-little-hotelier) (o SES.Hospedajes é o registo de viajantes do Ministério do Interior espanhol).

## Que datas abrange e como se envia?

O questionário básico abrange **sete dias consecutivos de cada mês, escolhidos aleatoriamente**. Aos hotéis de três, quatro e cinco estrelas são também pedidos os totais do mês inteiro ([metodologia, secções 7 e 8](https://www.ine.es/daco/daco42/ocuphotel/meto_eoh.pdf)). O prazo é o que consta da comunicação recebida. Para o pessoal e o ADR, o [formulário do INE](https://www.ine.es/daco/daco42/ocuphotel/eohxml_20.pdf) dá os cinco dias de calendário seguintes ao fim do mês.

Há duas formas de responder, e não usam as datas da mesma maneira:

1. **Formulário web do IRIA.** Inicie sessão em [iria.ine.es](https://iria.ine.es/iriaPortal/contents/index.jsf) com o número de ordem e a palavra-passe da mensagem e introduza os valores **apenas para os dias pedidos**. Ao submeter, o IRIA emite um comprovativo com um número único ([ajuda do IRIA](https://iria.ine.es/iriaPortal/contents/static/varios/ayuda.jsf), em espanhol).
2. **Ficheiro XML.** O programa de gestão gera o ficheiro e ninguém tem de voltar a digitar números. O ficheiro inclui **os dias do mês a partir do dia 1**, mesmo que o e-mail peça apenas uma semana.

À mão, isto obriga a percorrer cada reserva e contar hóspedes e dormidas por país e província.

## País e província: de onde vem a origem de cada hóspede

O INE agrupa os viajantes pelo local onde residem, não pela nacionalidade. Precisa de duas coisas:

- **O país, para todos os hóspedes.**
- **A província, apenas para quem vive em Espanha.**

Um hóspede de Lyon só precisa do país, França. Um hóspede de Gijón precisa de Espanha e Astúrias. Um cidadão francês que vive em Málaga conta como Málaga.

### No Little Hotelier

Abra a reserva, vá ao separador **Guests** e preencha **Country** e **Province/Region**. A lista de países está em inglês («Spain», «France»). As reservas do Booking.com e de outros canais costumam chegar sem morada, pelo que esses campos vêm vazios. A melhor altura para os preencher é no check-in, com o hóspede à frente. Duas semanas depois teria de lhe ligar para perguntar onde vive, o que soa estranho.

Introduza a província, não a localidade. Uma localidade ou uma província mal escrita acaba em **Em falta/Desconhecido**. Nomes em duas línguas são reconhecidos: Vizcaya ou Bizkaia, Gerona ou Girona.

O script gratuito [Easy Save Province and Country](/tools/ui/easy-save-province-country) acrescenta a lista de províncias a esse campo. Ao escolher uma, define automaticamente Espanha como país. Instala-se no navegador do computador e continua a ser necessário premir **Save** à mão.

::screenshot{src="/images/scripts/easy-save-province-country/to.webp" alt="Separador Guests de uma reserva no Little Hotelier, apresentado em espanhol, com a lista de províncias espanholas do script Easy Save Province and Country aberta sob o campo Provincia/Región" caption="O script gratuito transforma o campo da província numa lista de seleção e preenche o país (aqui com o Little Hotelier em espanhol)."}
::

### No Chekin, se já o usa

Se os seus hóspedes fazem o registo no Chekin, é possível que já tenham indicado onde residem. Ligue a sua própria conta em `/credentials/chekin`. Depois, no separador **Qualidade dos dados** do relatório:

1. Prima **Procurar no Chekin**.
2. Verifique cada sugestão. «Confirme: é de outro hóspede da reserva» pede-lhe que confira antes de aceitar.
3. Prima **Guardar no Little Hotelier**, ou **Guardar** numa única linha.

Apenas os campos vazios são preenchidos. Se o Chekin indicar uma coisa e o Little Hotelier outra, o programa mostra-lhe a diferença e não altera nada.

### O que o Hotelier Tools preenche e o que fica a seu cargo

| Dado | Quem fornece |
|---|---|
| Chegadas e dormidas por origem | Hotelier Tools, a partir das suas reservas |
| Quartos ocupados | Hotelier Tools, a partir dos quartos atribuídos |
| Camas suplementares | O Hotelier Tools conta as pessoas acima do número incluído na tarifa. Confira |
| ADR por tipo de cliente | Hotelier Tools, a partir das tarifas e do canal |
| País e província | O utilizador, no Little Hotelier. Por defeito, não são preenchidos automaticamente |
| Pessoal do período | O utilizador, no relatório |
| Acesso ao IRIA e dados do estabelecimento | O utilizador |

Uma limitação: todos os viajantes de uma reserva são contados na origem do hóspede principal. Se alguém de Bordéus e alguém de Bilbau viajarem juntos, o relatório coloca ambos no mesmo local.

As [verificações automáticas](/tools/bot/automated-checks) (beta) também detetam hóspedes sem país ou província. É necessário ativá-las em **Quando chegam**, **Durante a estadia** ou **Quando saem**, e só analisam reservas que já têm check-in ou check-out registado.

## Como preencher o inquérito do INE com o Hotelier Tools, passo a passo

Em dezembro de 2026 não encontrámos qualquer exportação para este inquérito no centro de ajuda do Little Hotelier. O Hotelier Tools lê as suas reservas com as suas próprias credenciais e prepara o relatório. A funcionalidade está marcada como estável.

### 1. Configure o estabelecimento

Abra **Configuração INE** (`/ine-setup`). Introduza o **NOrden** e a palavra-passe, prima **Testar ligação IRIA** e preencha a morada, capacidade, tipo e categoria. Os dados do estabelecimento só se introduzem uma vez. A palavra-passe muda: use a da mensagem mais recente do INE. Fica guardada de forma encriptada.

::screenshot{src="/images/blog/demo/en/ine-establishment-setup.webp" alt="Página Estabelecimento em Configuração INE no Hotelier Tools: aviso de só leitura na demonstração, cartão de acesso IRIA com o campo NOrden, a palavra-passe IRIA oculta e guardada de forma encriptada e o botão Testar ligação IRIA, seguido dos dados do estabelecimento com denominação social e morada" caption="Acesso ao IRIA e dados do estabelecimento." path="/ine-setup"}
::

### 2. Gere o relatório desde o dia 1 do mês

Abra **Origem dos hóspedes** (`/reports/guest-origins`). Escolha desde o **dia 1 do mês até ao último dia pedido pelo INE** e prima **Gerar relatório**. Se o e-mail pedir de 18 a 24 de janeiro, o relatório vai do dia 1 ao dia 24. **Semana de referência (do email do INE)** leva as datas do e-mail, 18 a 24.

Se a caixa de correio que recebe os e-mails do INE estiver ligada à Caixa de entrada do Hotelier Tools (alfa), verá o pedido com um botão **Gerar o relatório** que já define as datas certas.

::screenshot{src="/images/blog/demo/en/ine-guest-origins-by-origin.webp" alt="Separador Por origem do relatório Origem dos hóspedes: chegadas e dormidas por noite de 27/9 a 3/10, agrupadas em Outros países (Irlanda, Países Bajos e Reino Unido, com os nomes em espanhol) e Em falta/Desconhecido para hóspedes sem província espanhola, acima do início do cartão de envio ao INE" caption="Chegadas e dormidas por origem na demonstração, com os hóspedes sem província listados à parte. É uma semana de exemplo: para responder ao INE, o relatório começa no dia 1." path="/reports/guest-origins"}
::

### 3. Corrija os hóspedes sem origem

O separador **Qualidade dos dados** lista as reservas sem país ou província. Corrija-as no Little Hotelier e prima **Atualizar** nessa linha. Não precisa de voltar a gerar o relatório inteiro.

### 4. Valide, pré-visualize e envie

Em **Pessoal ao serviço durante o período**, preencha **Não remunerado (proprietários)**, **Remunerado, fixo (equivalente a tempo inteiro)** e **Remunerado, eventual**. Prima **Validar para o INE** e depois **Pré-visualizar XML** para ver o que vai ser enviado. **Enviar ao INE** submete o relatório ao IRIA. Não há volta atrás: um relatório enviado fica bloqueado.

### 5. Guarde o comprovativo

O comprovativo (*justificante*) do INE fica guardado junto ao relatório. **Relatórios guardados** (`/reports/list`) mostra cada relatório com o respetivo período e estado.

::demo-cta{path="/reports/guest-origins"}
::

A demonstração é um hotel fictício e nada é enviado ao INE a partir dela. Não introduza lá a sua palavra-passe do IRIA.

## Por que razão o INE rejeita um ficheiro XML com apenas uma semana?

Porque espera o mês desde o início. O INE indica que o questionário recolhe sete dias e acrescenta: «O ficheiro XML recolhe informação sobre todos os dias do mês». Refere também que o XML é validado no momento do envio e, se falhar, não é carregado ([relatório metodológico do INE, secção 18](https://www.ine.es/dynt3/metadatos/en/RespuestaPrint.htm?oper=238)).

Uma dessas verificações é aritmética de receção: as dormidas desta noite são as da noite anterior, mais chegadas, menos partidas. Com o fictício Hostal Mirador:

| Dia | Chegadas | Partidas | A dormir |
|---|---|---|---|
| 17 de janeiro | 2 | 1 | 10 |
| 18 de janeiro | 4 | 3 | 11 |
| 19 de janeiro | 1 | 5 | 7 |

O dia 18 bate certo: 10 + 4 − 3 = 11. Se o ficheiro começar no dia 18, o dia 17 não está lá e conta como zero: 0 + 4 − 3 = 1, quando está a declarar 11. Rejeitado, mesmo com os seus números certos.

É por isso que o Hotelier Tools prepara o ficheiro desde o dia 1 até ao último dia pedido. Tudo o que vem depois desse dia fica de fora. Se o seu relatório for mais curto, o programa propõe **Gerar o relatório desde o dia 1 do mês até ao fim destas datas**.

Um ponto importante a saber: o INE já aceitou um questionário semanal enviado com o Hotelier Tools através do formulário web do IRIA. Para um ficheiro XML que termina no último dia pedido, ainda não temos comprovativo. Esse ficheiro passa na verificação da soma acima, mas se o IRIA o rejeitar, introduza os valores dos dias pedidos no formulário web.

Outras causas de rejeição, recolhidas pelos programadores de um sistema hoteleiro de código aberto ([commitsun/pms, pull request 233](https://github.com/commitsun/pms/pull/233)): usar o questionário hoteleiro para apartamentos, datas que atravessam dois meses, camas suplementares ou berços não declarados e um hóspede de um país sem código normalizado.

## Quando está o relatório pronto para enviar?

Quando o período tiver terminado e todas as reservas estiverem apuradas. No topo do relatório verá **Pronto para enviar ao INE** ou **Ainda não está pronto para enviar**, com os motivos. Tudo isto tem de se verificar:

- O último dia pedido já passou. Para um pedido de 18 a 24 de janeiro, isso significa a partir do dia 25.
- Os dados foram lidos depois desse dia. Caso contrário, prima **Atualizar relatório**.
- Nenhuma chegada passada está ainda sem check-in e nenhuma partida passada está sem check-out.
- Nenhuma reserva está ainda provisória (por confirmar).
- Cada estadia tem um quarto, um país e, quando necessário, uma província.

Enquanto faltar alguma coisa, **Enviar ao INE** fica bloqueado. **Enviar mesmo assim** só aparece quando o prazo está prestes a terminar ou é desconhecido. Use-o apenas se tiver a certeza dos números, porque o que for enviado não pode ser corrigido.

### E o hóspede que nunca chegou?

A reserva fica «Confirmed» no Little Hotelier, tal como a de alguém que chegou e nunca teve o check-in registado. O relatório não consegue distingui-los, por isso pergunta-lhe.

- **Não chegou:** prima **Não chegou** junto à reserva e confirme com **O hóspede não chegou**. Os números não mudam, porque não estava a ser contado. Fica registado com o seu nome e pode ser anulado. Também pode cancelar a reserva no Little Hotelier, se for o caso.
- **Chegou:** registe o check-in e o check-out no Little Hotelier e atualize o relatório. Conta na data de chegada, mesmo que o registe tarde.

Para evitar que estes casos se acumulem, reveja as chegadas todas as noites: [o que acontece se se esquecer de marcar o check-in](/blog/forgotten-check-in-little-hotelier).

Pode começar a usar o Hotelier Tools **grátis, sem cartão**: [crie a sua conta](https://dashboard.hotelier.tools/register) ou veja primeiro a [demonstração aberta](https://demo.hotelier.tools), que não precisa de registo.

## Resumo

- O inquérito do INE é obrigatório assim que o INE seleciona o seu estabelecimento, e as multas vão até 30.050,61 € por dados falsos.
- País para cada hóspede; província para quem vive em Espanha. Registe-os no Little Hotelier, idealmente no check-in, com o [script gratuito de províncias](/tools/ui/easy-save-province-country).
- No formulário do IRIA introduz os dias pedidos. O ficheiro XML começa no dia 1 do mês.
- Envie quando o período tiver terminado e todas as reservas estiverem apuradas, incluindo a de quem nunca chegou.
- Os [relatórios INE do Hotelier Tools](/tools/bot/ine-reports) geram e validam o relatório, enviam-no pelo IRIA quando pedir e guardam os comprovativos. O Hotelier Tools é independente: não está associado à SiteMinder, ao Little Hotelier nem ao INE, nem tem o aval de qualquer deles.

Para os boletins de alojamento policiais e as regras noutros países, leia [regras de registo de hóspedes por país](/blog/guest-registration-rules-by-country).
