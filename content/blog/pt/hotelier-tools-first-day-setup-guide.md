---
title: "Configure o Hotelier Tools numa tarde: guia passo a passo com capturas de ecrã para hotéis com Little Hotelier"
seoTitle: "Guia de configuração do Hotelier Tools: primeiro dia (2026)"
description: "Configure o Hotelier Tools para o Little Hotelier numa tarde: ligue a conta, preencha os dados do alojamento, adicione a equipa, ative verificações e lembretes."
date: 2026-11-26
category: tips
tags: [configuração, onboarding, little hotelier, guia, lista de verificação, equipa, automação, ia]
keywords: [configuração hotelier tools, como configurar o hotelier tools, guia hotelier tools little hotelier, onboarding hotelier tools, configurar extensão little hotelier, guia de configuração de software hoteleiro, hotelier tools primeiro dia, lista de automação hoteleira]
feature: dashboard
demoPath: /
cover: /images/blog/demo/en/dashboard-overview.webp
coverAlt: "Visão geral do painel do Hotelier Tools, o primeiro ecrã após iniciar sessão, com as chegadas de hoje, itens em aberto e links para os módulos principais"
faq:
  - q: "Quanto tempo demora a configuração?"
    a: "Cerca de uma tarde num hotel pequeno: ligar o Little Hotelier, adicionar a equipa, ativar as verificações e lembretes que quer e configurar as fontes da IA. Pode adicionar chaves de API e ferramentas de IA mais tarde."
  - q: "Preciso de alterar alguma coisa no Little Hotelier?"
    a: "Não. O Hotelier Tools inicia sessão com o seu próprio acesso ao Little Hotelier e lê e escreve através dos mesmos ecrãs do Little Hotelier que a sua equipa já usa. Mantenha o seu acesso ao Little Hotelier como está."
  - q: "Os lembretes de pagamento automáticos vêm ativados por predefinição?"
    a: "Não. Uma regra de lembrete fica desativada até a ativar na lista de regras. Use primeiro o Preview para ver o que faria hoje."
  - q: "A minha equipa pode usar os seus próprios acessos?"
    a: "Sim. Convide cada pessoa com o seu próprio acesso e atribua-lhe uma função, para que a receção, a limpeza e o proprietário vejam apenas o que precisam."
  - q: "Preciso de uma chave de API no primeiro dia?"
    a: "Não. Crie uma só quando uma ferramenta precisar, como um assistente de IA ou um fluxo de trabalho n8n. Dê-lhe o nome dessa ferramenta, para a poder revogar isoladamente."
---

O Hotelier Tools acrescenta verificações, lembretes, faturação, respostas de IA e relatórios por cima do Little Hotelier. Não precisa de mudar nada e pode ativar cada parte quando estiver pronto. Este guia percorre a primeira tarde, pela ordem que causa menos surpresas. Cada passo diz o que clicar, o que deve ver e o que deixar desativado por agora.

Tenha à mão: o seu acesso ao Little Hotelier, uma lista da sua equipa, o endereço da sua página de FAQ (se tiver) e as suas regras da casa.

## Passo 1: inicie sessão e confirme a visão geral

Inicie sessão no Hotelier Tools com a sua própria conta. O primeiro ecrã é a visão geral do painel, com as chegadas de hoje, itens em aberto e atalhos para cada módulo.

::screenshot{src="/images/blog/demo/en/dashboard-overview.webp" alt="Painel do alojamento no Hotelier Tools com o nome do hotel, avisos de configuração por falta de site e de endereço de resposta, dois canais de mensagens que precisam de atenção e mosaicos para Little Hotelier, Booking.com, AI knowledge e preços" caption="A visão geral mostra o que ainda falta. Resolva os avisos antes de ativar o que quer que seja." path="/"}
::

**Verifique:** o nome do alojamento e os mosaicos de estado coincidem com o que vê no Little Hotelier. Leia os avisos no topo: listam o que ainda falta ao alojamento.

## Passo 2: ligue o Little Hotelier

Abra **Credentials** (`/credentials`) e ligue a sua conta do Little Hotelier. O Hotelier Tools guarda o acesso cifrado e usa-o apenas para o que a aplicação web do Little Hotelier permite.

**Verifique:** aparece uma reserva que conhece bem, com o mesmo nome de hóspede, datas e quarto. Se a ligação falhar com um erro de início de sessão, verifique primeiro a palavra-passe no Little Hotelier. Falhas repetidas de início de sessão podem bloquear o acesso durante algum tempo, por isso não continue a tentar.

## Passo 3: preencha os dados do alojamento

A visão geral avisa de lacunas que impedem os hóspedes de obter respostas. Abra **Settings, Your property** e preencha:

- o endereço do site (ou a sua página de reservas diretas)
- um número de telefone e um endereço de e-mail de resposta, para que as mensagens dos hóspedes tenham forma de obter resposta

A visão geral avisa quando falta um dado, para que o possa riscar da lista.

## Passo 4: adicione a equipa com os seus próprios acessos

Abra **Settings, Team** e convide cada pessoa. Atribua a cada uma uma função que corresponda ao trabalho, como receção, limpeza ou proprietário.

::screenshot{src="/images/blog/demo/en/team-hotelier-tools-logins.webp" alt="Página Team em Settings no Hotelier Tools com um aviso de que estes acessos são só para o Hotelier Tools, o número de lugares e a lista da equipa com a função e o estado de cada pessoa" caption="Um acesso por pessoa. O aviso explica que o Little Hotelier continua a ver as alterações como feitas pelo utilizador ligado, e que remover alguém aqui termina de imediato o seu acesso." path="/settings/team"}
::

**Verifique:** cada pessoa inicia sessão com a sua própria conta. Acessos partilhados tornam o registo de auditoria inútil, por isso evite-os.

Os acessos do Hotelier Tools são separados dos utilizadores do Little Hotelier. A sua única ligação ao Little Hotelier é a que o alojamento usa; os membros da equipa nunca veem a respetiva palavra-passe. As funções e permissões são explicadas no [guia de funções da equipa](/blog/team-roles-permissions-little-hotelier).

## Passo 5: ative as verificações de que precisa

Abra **Automated checks** e ative as verificações que correspondem aos seus problemas: quartos em falta, documentos de identificação em falta, saldos por pagar e reservas que precisam de um olhar mais atento em cada fase da estadia. Comece com duas ou três, para que a primeira lista seja curta o suficiente para a trabalhar.

**Verifique:** abra a lista de problemas e resolva os primeiros itens. Se uma verificação assinalar algo que sabe estar bem, ajuste-a antes de adicionar mais.

Mais detalhes no [guia das verificações automáticas](/blog/automated-checks-little-hotelier-reservations).

## Passo 6: configure os lembretes de pagamento, mas mantenha-os desativados por agora

Abra **Payment reminders**. Uma regra nova está **desativada**: nada é enviado até a ativar na lista de regras.

::screenshot{src="/images/blog/demo/en/payment-reminders-rule-editor.webp" alt="Editor de regras de lembretes de pagamento com a regra desativada, o valor mínimo em dívida, a seleção de canais e as definições de calendário dos lembretes" caption="Defina a regra e depois use o Preview para ver o que enviaria hoje. Ative-a só depois de ler a pré-visualização." path="/payment-reminders"}
::

1. Defina o valor mínimo em dívida, para que pequenos saldos de arredondamento sejam ignorados.
2. Escolha os canais a que a regra se aplica.
3. Defina os dias de lembrete.
4. Carregue em **Preview** e leia a lista de hóspedes que contactaria.
5. Só então ative a regra.

**Verifique:** a lista de pré-visualização contém apenas hóspedes que realmente quer contactar. Reservas canceladas e faltas de comparência nunca são incluídas.

## Passo 7: ensine à IA as suas FAQ e notas da casa

Abra **Inbox** e depois o separador **FAQ & knowledge**. Adicione a sua página pública de FAQ pelo endereço, cole as suas regras da casa como texto simples e escreva as notas da casa. A IA responde a partir destas fontes e de mais nada.

::screenshot{src="/images/blog/demo/en/guest-messaging-faq-knowledge.webp" alt="Ecrã FAQ and knowledge com uma fonte de FAQ guardada e a caixa de texto das notas da casa" caption="As fontes são o que a IA pode citar. Mantenha-as curtas, factuais e atualizadas." path="/messaging/faq"}
::

**Verifique:** faça a si próprio três perguntas que um hóspede costuma fazer e leia as respostas. Depois faça uma pergunta que sabe que não está nas suas fontes. Uma boa resposta diz que não sabe. O método completo está no [guia de FAQ e notas da casa](/blog/teach-hotel-ai-your-faq-and-house-notes).

## Passo 8: ligue as suas ferramentas de IA, só se precisar delas

Se quiser que um assistente de IA leia os seus dados, crie uma chave de API e ligue a ferramenta. Abra **Developer, API and MCP, API Keys**, dê à chave o nome da ferramenta (por exemplo `claude-desk`), copie-a uma só vez e guarde-a nas definições da sua ferramenta, nunca num ficheiro partilhado.

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="Página de chaves de API com o formulário Generate a new key e uma chave ativa com um botão Revoke" caption="Uma chave por ferramenta. Revogue a chave de qualquer ferramenta que deixe de usar." path="/developer/api-keys"}
::

Dê à primeira chave apenas permissões de leitura. Adicione permissões de escrita só quando tiver um passo de aprovação. A configuração de cada ferramenta está no [guia de configuração do MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode) e no [guia de autenticação da API](/blog/hotel-api-authentication-api-keys).

## Passo 9: anote o que configurou

Guarde uma nota curta: que verificações estão ativas, que regras de lembrete estão ativas e os seus dias, quem tem que função, que chaves existem e para que ferramenta é cada uma. Reveja essa nota uma vez por mês. É a forma mais rápida de explicar a sua configuração a um novo membro da equipa ou ao contabilista.

## O que deixar para depois

- Automação de faturação, até ter verificado uma fatura à mão.
- Preços dinâmicos, até saber que preços quer proteger.
- Links de check-in de hóspedes e o registo policial, até a equipa acordar quem os envia.
- Ferramentas de IA com escrita ativada, até ter usado ferramentas só de leitura durante algumas semanas.

## Resumo

1. Inicie sessão e confirme a visão geral.
2. Ligue o Little Hotelier e confirme uma reserva conhecida.
3. Preencha os dados do alojamento que a visão geral pede.
4. Convide a equipa com os seus próprios acessos e funções.
5. Ative duas ou três verificações e resolva a primeira lista.
6. Pré-visualize os lembretes de pagamento e depois ative-os.
7. Adicione as suas FAQ e notas da casa e depois teste-as.
8. Crie chaves de API só para as ferramentas que usa.
9. Anote a configuração e reveja-a todos os meses.

Seguinte: [ensine as suas FAQ ao assistente de IA](/blog/teach-hotel-ai-your-faq-and-house-notes), ou [o que o Hotelier Tools pode fazer por si](/what-hotelier-tools-can-do).
