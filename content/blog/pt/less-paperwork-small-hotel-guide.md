---
title: "Menos papelada, mais hotel: guia para pequenos hotéis que usam o Little Hotelier"
seoTitle: "Menos papelada em pequenos hotéis com o Little Hotelier"
description: "Um dia e um mês numa pensão com Little Hotelier: chegadas, e-mail, preços, faturas e INE espanhol, mais um plano de sete dias para reduzir a papelada."
date: 2026-12-28
category: tips
tags: [papelada, pequeno hotel, pensão, receção, faturas, ine, little hotelier]
keywords: [reduzir papelada hotel, gestão pequeno hotel, como gerir uma pensão, automatizar tarefas hotel, gestão receção hotel, guia little hotelier]
feature: dashboard
demoPath: /daily
cover: /images/blog/demo/en/daily-lists-housekeeping.webp
coverAlt: "Listas do dia do Hotelier Tools, separador Limpeza: cada quarto, o que há para fazer e que hóspede sai, chega ou fica. Dados fictícios de demonstração"
faq:
  - q: "Por onde começar a reduzir a papelada num pequeno hotel?"
    a: "Registe cada check-in antes de fechar a receção. Não custa nada, faz-se no Little Hotelier e dele dependem o check-out automático, a fatura à saída e, em Espanha, o inquérito de ocupação do INE."
  - q: "É preciso deixar o Little Hotelier para usar o Hotelier Tools?"
    a: "Não. As suas reservas, tarifas e faturas continuam no Little Hotelier. O Hotelier Tools lê o que lá está. Só escreve quando lhe pede, quando vence uma tarefa que ativou ou quando um hóspede preenche um formulário que lhe enviou."
  - q: "O que funciona sozinho assim que ligo o Little Hotelier?"
    a: "Algumas tarefas que não alteram nada no Little Hotelier. As duas que mais se notam são a verificação Antes de chegarem, que avisa a sua equipa, e a verificação da lista de espera, que avisa quem pediu determinadas datas quando ficam livres. O check-out automático, a fatura à saída, os lembretes de pagamento e o piloto automático de preços vêm desativados."
  - q: "Preciso de inteligência artificial?"
    a: "Não. As listas, as verificações, as faturas, a lista de espera e o relatório do INE funcionam por regras fixas. A IA é opcional: pode usá-la para fazer perguntas em linguagem corrente, traduzir textos ou preparar rascunhos."
  - q: "Serve de alguma coisa se o meu hotel não for em Espanha?"
    a: "Sim, exceto duas partes. O inquérito de ocupação do INE e o registo de viajantes no SES.Hospedajes para a polícia são obrigações de hotéis em Espanha. O resto funciona para qualquer hotel que use o Little Hotelier."
---

Para reduzir a papelada num pequeno hotel que usa o Little Hotelier, anote cada dado uma vez e a tempo: o check-in, o quarto, o documento de identificação, a empresa, a província. Este guia acompanha um hostal (uma pequena pensão espanhola) ao longo de um dia e de um mês, e mostra em cada passo o que se faz no Little Hotelier, o que o Hotelier Tools pode assumir e onde está o guia completo.

O Hostal Siete Gatos («Sete Gatos») é fictício, tal como os seus hóspedes. Tem doze quartos, uma proprietária, Pilar, e um rececionista à tarde, Rubén. Gatos, até agora, nenhum.

::callout{type="info" title="Ferramenta independente"}
O Hotelier Tools não faz parte da SiteMinder nem do Little Hotelier, nem é aprovado por estas empresas. Liga-se com os dados de acesso ao Little Hotelier do seu próprio hotel.
::

## Onde vai parar o tempo num pequeno hotel?

Quase nunca numa tarefa grande. Vai-se a procurar, outra vez, um dado que ninguém anotou. Eis o que fica parado no Hotelier Tools quando falta um dado no Little Hotelier:

| O que falta na reserva | O que fica parado depois |
|---|---|
| **O check-in** | O check-out automático ignora-a, a fatura à saída não é enviada e, em Espanha, o relatório do INE (o inquérito de ocupação do instituto de estatística) não fica pronto |
| **O quarto** | Essa chegada não tem linha na folha de limpeza |
| **O pagamento** | O check-out automático deixa-a para uma pessoa |
| **O documento de identificação** | O check-out automático também não a fecha e, na faturação de fim de mês, cai em **Erros** |
| **O CIF (número fiscal espanhol) ou a morada da empresa** | A fatura da empresa não é emitida |
| **O país ou a província** | O relatório do INE fica à espera |

Não lhe vamos dizer quantas horas vai poupar, porque não o medimos. Meça-o por si: durante uma semana, faça um risco num papel cada vez que abrir uma reserva para procurar algo que já tinha perguntado.

## Antes de os hóspedes chegarem: quartos e valores em dívida

Sexta-feira, 12 de fevereiro de 2027, 9:20. Pilar abre o e-mail com o primeiro café.

**À mão**, iria a **Front Desk > Reservations** no Little Hotelier, filtraria pela data de entrada e procuraria espaços vazios nas colunas **Room** e **Outstanding**. Funciona, se alguém se lembrar todos os dias.

**Com o Hotelier Tools**, a verificação **Antes de chegarem** revê todas as manhãs as chegadas dos próximos 7 dias e só envia e-mail se houver algo novo ou alterado. Cria-se sozinha quando liga o Little Hotelier, caso ainda não tenha outra verificação. Confirme-a em **Verificações automáticas** (`/automated-checks`, beta).

Não está lá? Ative-a com **Guardar e ativar tarefa**, mas veja primeiro os seletores. Se a criar manualmente, **Ajustar cêntimos automaticamente** e **Registar pré-pagamentos OTA nesta etapa** vêm ativados, e ambos escrevem no Little Hotelier. (Uma OTA é uma agência de viagens online, como o Booking.com.)

O e-mail de hoje traz dois avisos:

- A família Duarte reservou ontem à noite, chega hoje e não tem quarto.
- Ana Ferrer, que reservou no site do hostal, chega na sexta-feira, dia 19, e deve 116,00 €.

O aviso de saldo em dívida deixa de fora as reservas introduzidas à mão no Little Hotelier: verifique-as diretamente.

Pilar atribui o quarto no Little Hotelier e carrega em **Verificar**, em **Problemas**. Para casos como o da Ana existem os **Lembretes de pagamento**, que escrevem ao hóspede nos dias que escolher. Vêm desativados e **Pré-visualizar hoje** mostra a quem escreveriam sem enviar nada.

Leia mais em [os 8 problemas a detetar antes de os hóspedes chegarem](/blog/hotel-front-desk-checklist-automation) e [links e lembretes de pagamento](/blog/little-hotelier-payment-links).

### E os dados dos viajantes?

Podem chegar antes das malas. Com o [check-in online](/blog/online-check-in-links-little-hotelier) (alfa, desativado por predefinição), o hóspede preenche os dados de todo o grupo no telemóvel. Se já faz isto com o Little Hotelier ou a Chekin, não ative outro: dois formulários são mais papelada, não menos.

## E-mail e mensagens: têm reserva?

12:30. Quatro e-mails por ler e quatro tarefas diferentes:

| O que diz | Têm reserva? | O que faz Pilar |
|---|---|---|
| Javier Olmo pede uma fatura em nome da empresa | Sim, chega hoje | Envia-lhe o formulário de dados de faturação |
| Um casal pergunta por maio | Não | Responde com preço e ligação de reserva |
| Irene Soler pergunta se há elevador | Sim, chega hoje | Responde e anota rever a descrição |
| Alguém exige um reembolso e envia um link | Não | Não clica em nada e verifica à parte |

A pergunta que os separa responde-se procurando o remetente no Little Hotelier. Com a caixa de correio ligada, a **Caixa de entrada** (`/messaging`, alfa) procura por si, coloca a reserva ao lado da mensagem e avisa se detetar sinais de burla. Não apanha todas nem decide por si. O método completo está em [como organizar o e-mail do hotel](/blog/hotel-inbox-booking-invoice-question-scam), e os esquemas mais comuns em [mensagens fraudulentas dirigidas a hotéis](/blog/hotel-scam-messages). Se programa, também pode [ler o e-mail do hotel através da API](/blog/ai-review-hotel-emails-api).

Se todas as semanas perguntam pelo elevador, o problema está na sua página de reservas, que não o indica. Corrija-o uma vez, em todos os idiomas: [melhorar e traduzir a descrição do alojamento](/blog/translate-property-description-little-hotelier).

## Preços e datas esgotadas

### Estou demasiado barato no próximo sábado?

17:00. Pilar olha para sábado, 20 de fevereiro, para duas pessoas. O seu quarto duplo está a 54 € no Little Hotelier e aparece a 63 € no Booking.com. No mesmo portal, os três vizinhos pedem 74 €, 78 € e 81 €.

A comparação justa faz-se entre portais de reservas: 63 € contra 74 €, menos 11 € do que o mais barato. Sobe o duplo para 60 € em **Front Desk > Inventory** e, com a mesma margem no portal, ficará perto dos 70 €.

Pode verificar isto no relatório **Competitor rates** do Little Hotelier, se a sua conta o incluir, ou em **Preços da concorrência** (`/competitor-prices`, beta), que reúne vários portais de reservas. Não são preços em tempo real e a página não altera tarifas. Mais em [preços da concorrência hoteleira](/blog/competitor-prices-hotel-market).

### O que dizer a quem pergunta quando está cheio?

17:40. Carla Nieto telefona: quer um duplo de quinta-feira, 25, a domingo, 28 de março, na Páscoa. Já não há nada. Rubén podia apontá-la no caderno, que já tem três Carlas sem apelido. Em vez disso, adiciona-a à **Fila de disponibilidade** (`/availability-watch`, beta), a lista de espera.

Por predefinição, a disponibilidade é verificada de 3 em 3 horas. Se as três noites ficarem livres, Carla recebe uma mensagem com a ligação de reserva. A lista não lhe bloqueia o quarto e avisa ao mesmo tempo todos os pedidos compatíveis.

- O que dizer e o que preparar: [agosto, Páscoa e fins de semana prolongados](/blog/hotel-waitlist-august-easter-long-weekends).
- Os passos: [uma lista de espera para datas esgotadas](/blog/hotel-waitlist-sold-out-dates).
- Agências e grupos: [a fila de pedidos](/blog/hotel-availability-requests-queue).

## Dia de chegada: lista impressa e check-in registado

De manhã, Pilar tinha imprimido as **Listas do dia** (`/daily`): chegadas, partidas, hóspedes na casa e limpeza, com **Imprimir todas as listas**. O Little Hotelier também tem [os seus próprios relatórios matinais](/blog/little-hotelier-daily-lists). Estas são as chegadas:

| Hóspede | Quarto | Noites | Valor em dívida | O que fazer |
|---|---|---|---|---|
| Família Duarte, 4 pessoas | 11, acabado de atribuir | 3 | 0,00 € | Avisar a limpeza |
| Javier Olmo | 5 | 1 | 0,00 € | Fatura para a empresa |
| Irene Soler, 2 pessoas | 3 | 2 | 0,00 € | Nada |
| Lukas Brandt | 9 | 1 | 58,00 € | Cobrar à chegada |

Lukas chega às 21:40, com o telefone a tocar. Rubén cobra-lhe a estadia, regista o pagamento, entrega-lhe a chave e explica o pequeno-almoço. Não marca o check-in.

Teria aparecido no separador **Chegadas**, onde Lukas é o único sem «Check-in feito». Mas alguém tem de o abrir: **não chega nenhum alerta nessa mesma noite**. Rubén tranca a porta e vai para casa. Lembre-se de Lukas.

A rotina que evita que isto lhe aconteça está em [o que acontece se se esquecer de marcar o check-in](/blog/forgotten-check-in-little-hotelier).

## O check-out e a fatura

Sábado, dia 13. Javier sai cedo e a fatura é enviada sozinha. Eis o que aconteceu nos bastidores:

1. **Ele próprio escreveu os dados.** Na sexta-feira, em **Links para hóspedes** (`/invoice-on-leave/links`, desativado até o ligar), Pilar carregou em **Nova ligação** e escolheu **Criar e enviar ao hóspede**. Javier introduziu a empresa, o CIF e a morada. Como esses campos estavam vazios, passaram diretamente para a reserva.
2. **Pilar verificou-os e marcou a estadia.** Em **Fatura à saída > Adicionar reservas** (`/invoice-on-leave/add`) ativou **Fatura automática**.
3. **Às 15:05**, a tarefa de check-out fechou a estadia. Tinha o check-in feito, o documento de identificação registado e nada em dívida.
4. **Às 16:00**, a tarefa de faturação pediu ao Little Hotelier que gerasse a fatura e a enviasse por e-mail.

Ambas as tarefas vêm desativadas, porque uma altera reservas e a outra escreve aos seus hóspedes. Criam-se em **Fatura à saída** (`/invoice-on-leave`, beta). Sem a tarefa de faturação, o formulário guarda os dados e fica tudo por aí.

**À mão**, no Little Hotelier, faz-se **Invoices > Generate invoice** e depois **Email > Invoice** em cada reserva. Para duas saídas, chega perfeitamente.

E Lukas? Também já saiu. A reserva continua em **Confirmed**, por isso nada a fecha. O e-mail da tarefa de check-out indica-o como possível no-show nesse dia e nos dias seguintes, mas ninguém se detém a lê-lo.

::screenshot{src="/images/blog/demo/en/daily-lists-departures.webp" alt="Separador Partidas das Listas do dia na demonstração: dois hóspedes de saída, cada um com 0,00 € em dívida e a etiqueta Sem fatura" caption="As partidas do dia, com o valor em dívida e se já têm fatura." path="/daily/departures"}
::

Leia mais em [enviar a fatura no check-out](/blog/send-invoice-to-guest-at-checkout), [faturas em nome de empresa](/blog/invoice-in-company-name) e [as páginas onde os hóspedes tratam de tudo sozinhos](/blog/hotel-guest-self-service-pages).

## Fim de mês: o inquérito do INE e as faturas

### O inquérito do INE, em Espanha

Segunda-feira, 22 de fevereiro. O INE, Instituto Nacional de Estatística de Espanha, selecionou o Siete Gatos para o inquérito de ocupação (apenas hotéis em Espanha) e pede a semana de 15 a 21 de fevereiro. À mão, Pilar contaria hóspedes e dormidas por país e província e introduziria tudo no site do INE. Em **Origem dos hóspedes** (`/reports/guest-origins`) gera o relatório de dia 1 a 21, porque o ficheiro começa no dia 1 do mês.

O ecrã diz **Ainda não está pronto para enviar**, por dois motivos: faltam províncias em três reservas e um tal Lukas Brandt, que chegou no dia 12, continua sem check-in.

Rubén lembra-se dele: veio, dormiu e deixou uma boa gorjeta. Pilar marca o check-in e o check-out no Little Hotelier, completa as províncias e atualiza o relatório, que ganha uma chegada e uma dormida. Se Lukas não tivesse vindo, teria carregado em **Não chegou**.

O clique que faltou numa sexta-feira apareceu dez dias depois. Mais em [o inquérito do INE a partir do Little Hotelier](/blog/ine-hotel-occupancy-survey).

### As faturas do mês

Segunda-feira, 1 de março. Pilar abre **Transferir faturas** (`/invoices`), carrega em **Gerar faturas** e escolhe **Mês passado**. Antes de avançar, revê as caixas de seleção, porque algumas vêm marcadas e escrevem no Little Hotelier: concluir check-outs pendentes, marcar como pagas as reservas que o portal já cobrou e, consoante a configuração, corrigir diferenças de alguns cêntimos.

O hostal teve 43 saídas em fevereiro. No final, 41 têm fatura e 2 ficam em **Erros** com «Falta DNI» (o DNI é o documento de identificação espanhol), porque o formulário exige documento de identificação salvo se desmarcar essa opção. A de Javier já existia e não se repete. Nada é enviado aos hóspedes.

O ZIP com todos os PDF é trimestral, não mensal, pelo que Pilar transferirá a cópia para o contabilista em abril. Os passos e as opções estão em [transferir e emitir faturas do Little Hotelier](/blog/download-all-little-hotelier-invoices). A outra metade, a lavandaria e a eletricidade, está em [faturas de fornecedores](/blog/supplier-invoices-by-email).

## Com a sua própria IA

Também pode perguntar em vez de abrir ecrãs. Ligue o [Claude](/blog/connect-claude-to-little-hotelier), o [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) ou o [Grok, o Codex e as opções da Google](/blog/connect-gemini-grok-codex-to-little-hotelier), escolha **Só leitura** e experimente isto à hora de fecho:

::prompt{label="Antes de fechar a receção"}
Com o Hotelier Tools: quem devia chegar hoje e ainda não tem check-in feito? Quem chega amanhã sem quarto atribuído? Quem sai amanhã com valor por pagar? Diga-me que datas verificou e não altere nada.
::

A primeira pergunta teria apanhado Lukas. Tenha em conta que a IA responde quando pergunta; não fica de vigia. E tudo o que lê, incluindo nomes e valores, passa pela empresa que a fornece.

- Mais prompts: [25 prompts para a receção](/blog/ai-prompts-little-hotelier-recipes).
- Sem ligar outra IA: [o Chat de IA do painel](/blog/ai-assistant-hotel-front-desk) (beta).
- Para alterar preços ou fechos: [configurar o Little Hotelier com a sua IA](/blog/configure-little-hotelier-with-ai).
- Para receber por e-mail sem perguntar: [três receitas de n8n](/blog/n8n-little-hotelier-api-mcp-connect) e [as chegadas de amanhã](/blog/n8n-daily-arrivals-email-little-hotelier).

## O que continua a ser trabalho seu

- **Saber quem entrou pela porta.** Nenhum programa viu Lukas.
- **Verificar os dados.** Ninguém valida o CIF junto da Hacienda (a autoridade tributária espanhola), e olhar para o documento de identificação continua a ser consigo.
- **Decidir.** O preço, o reembolso, o e-mail suspeito e o envio do relatório do INE cabem a uma pessoa.
- **Acompanhar o que é novo.** O painel está em beta, e a Caixa de entrada, o check-in online e o portal do hóspede estão em alfa. Mantenha o seu método habitual até confiar neles.

## A sua primeira semana, dia a dia

Uma coisa por dia, por esta ordem:

| Dia | O que faz | Como sabe que está a funcionar |
|---|---|---|
| **1** | Ligue o Little Hotelier em **Credenciais** (`/credentials`), de preferência com a conta **Avançada**. Escolha quem recebe os alertas em **Definições > Destinatários dos relatórios** | Em **Reservas**, uma reserva que conhece mostra as datas e o quarto |
| **2** | Imprima as **Listas do dia** e use-as a par da sua lista habitual. Ao fim do dia, passe por **Chegadas** | Ambas as listas dizem o mesmo e todos os que dormem na casa aparecem com «Check-in feito» |
| **3** | Abra **Problemas** e corrija o que **Antes de chegarem** encontrou | Ao carregar em **Verificar**, o aviso fecha |
| **4** | Crie a tarefa de **Fatura à saída** e ative **Fatura automática** apenas numa reserva que tenha endereço de e-mail. Faça o check-out à mão, antes das 16:00 | O hóspede recebe uma fatura, uma só vez, com os seus dados |
| **5** | Adicione à **Fila de disponibilidade** alguém que pediu uma data esgotada | O cartão **Verificações da fila** mostra **Em execução** |
| **6** | Em **Concorrência e mercado**, introduza a sua localidade, o nome do seu hotel e o de três a cinco vizinhos, exatamente como aparecem no site de reservas. Guarde e, em **Preços da concorrência**, carregue em **Recolher dados…** e **Pôr recolha na fila** | Vê o seu preço e o deles para a mesma noite |
| **7** | Ligue a sua IA em modo **Só leitura** e pergunte-lhe pelas chegadas de amanhã | Diz o mesmo que as **Listas do dia** |

**Deixe desativado esta semana:** o check-out automático (em **Fatura à saída** verá um aviso vermelho a sugeri-lo; pode esperar), os lembretes de pagamento, o piloto automático de preços e o **Acesso total** para a IA. **Para a segunda semana:** a caixa de correio, o formulário de faturação e, se precisar, o check-in online.

A configuração ecrã a ecrã está no [guia do primeiro dia](/blog/hotelier-tools-first-day-setup-guide).

::demo-cta{path="/daily"}
::

Pode começar a usar o Hotelier Tools **grátis, sem cartão**: [crie a sua conta](https://dashboard.hotelier.tools/register), ou veja primeiro a [demonstração aberta](https://demo.hotelier.tools), que não precisa de registo.

## Resumo

- A papelada num pequeno hotel resume-se quase sempre a procurar dados em falta. Anote-os uma vez, com o hóspede à sua frente.
- O primeiro é o check-in: sem ele, o check-out automático, a fatura à saída e, em Espanha, o relatório do INE ficam parados.
- De manhã, **Antes de chegarem** e **Listas do dia**. À noite, **Chegadas**. No início do mês, **Gerar faturas** e esvaziar **Erros**.
- Ative uma coisa por dia e confirme cada uma antes de passar à seguinte.
