---
title: "Configurar o Little Hotelier com a sua IA: o que pode alterar e o que fica por sua conta"
seoTitle: "Configurar o Little Hotelier com IA: o que pode alterar"
description: "Que definições do Little Hotelier uma IA como o Claude ou o ChatGPT pode alterar, em que nunca mexe e como fazer pedidos em segurança, passo a passo."
date: 2026-12-28
category: ai
tags: [ia, little hotelier, configuração, mcp, preços, canais]
keywords: [configurar little hotelier com ia, little hotelier chatgpt, little hotelier claude, alterar preços little hotelier com ia, fechar chegadas booking.com little hotelier, definições little hotelier, automatizar little hotelier]
feature: api-mcp
demoPath: /price-recommendations
cover: /images/blog/demo/en/price-recommendations-apply-dialog.webp
coverAlt: "A janela Aplicar ao Little Hotelier na demonstração do Hotelier Tools: três noites do quarto Doble Estándar com o preço atual e o novo, e o aviso de que não existe anulação automática"
faq:
  - q: "O ChatGPT consegue configurar o Little Hotelier?"
    a: "Em parte. Ligado através do Hotelier Tools, consegue ler os preços, as restrições e as descrições, e alterar alguns deles se lhe der acesso total. Consoante o seu plano da OpenAI, pode apenas permitir leitura. Criar quartos, tarifas ou impostos continua a fazer-se no Little Hotelier."
  - q: "A IA pode alterar alguma coisa sem perguntar?"
    a: "Depende de onde a utiliza. No Chat de IA do Hotelier Tools, todas as alterações aguardam até premir «Confirmar e executar». Com a sua própria IA não existe esse cartão: se chamar uma ferramenta de escrita, a alteração é feita. Por isso, convém ligá-la em modo Só leitura."
  - q: "Consegue criar novos tipos de quarto ou tarifas?"
    a: "Não. Também não mexe em impostos, camas, fotografias, utilizadores nem ligações de canais. Tudo isso é feito no Little Hotelier."
  - q: "É possível anular uma alteração de preço?"
    a: "Não existe anulação automática. Anote o preço anterior, ou peça à IA para o mostrar primeiro, e volte a introduzi-lo se for preciso. Cada preço aplicado fica registado em Histórico e resultados."
  - q: "As descrições alteradas pela IA aparecem na página de reservas?"
    a: "Por predefinição, não. Ficam guardadas no Hotelier Tools. Para que quem reserva as consiga ler, tem de as copiar e colar no Little Hotelier."
  - q: "Isto é uma funcionalidade oficial do Little Hotelier?"
    a: "Não. O Hotelier Tools é um produto independente que se liga com os dados de acesso do próprio hotel. Não faz parte da SiteMinder nem do Little Hotelier, nem é aprovado por estas empresas."
---

Se o seu hotel ou alojamento usa o Little Hotelier, pode alterar parte da sua configuração a partir de uma IA como o Claude ou o ChatGPT, ligando-a através do Hotelier Tools. Os preços e os fechos de chegadas ou partidas chegam de imediato ao Little Hotelier, os fechos num único canal vão para o gestor de canais e as descrições ficam no Hotelier Tools até as colar lá.

O resto fica por sua conta: criar quartos, tarifas e impostos, ou ligar canais. Este guia separa os dois lados, para não dar uma alteração por feita quando ela nunca saiu do seu ecrã.

## A resposta curta

- **Passa de imediato:** o preço de noites específicas, bem como abrir ou fechar chegadas e partidas.
- **Vai para o gestor de canais (SiteMinder):** parar vendas, chegadas ou partidas num único canal, como o Booking.com.
- **Fica no Hotelier Tools:** regras de preços, descrições, traduções e detalhes dos quartos.
- **A IA não faz:** quartos, tarifas, impostos, fotografias, utilizadores e ligações de canais.

## O problema: três decisões e vários menus

Vêm aí as festas da vila. Quer subir o preço do quarto duplo na sexta-feira e no sábado, impedir chegadas no sábado para uma única noite e fechar as chegadas de domingo apenas no Booking.com. São três decisões que se tomam num minuto, de café na mão.

Depois é preciso encontrá-las nos menus. Os preços e as chegadas para todos os canais estão num sítio; o fecho no Booking.com está noutro.

Para uma única noite, fazer à mão chega perfeitamente. A IA começa a compensar quando a alteração abrange várias noites, vários quartos e um canal tratado de forma diferente.

## Onde alterar cada definição à mão no Little Hotelier

Eis o mapa, incluindo outras definições sobre as quais também pode perguntar a uma IA:

| O que quer alterar | Onde fica no Little Hotelier |
|---|---|
| Preços, estadia mínima, chegadas e partidas | **Front Desk > Inventory**, noite a noite ou com **Bulk Update** ([guia](https://helpcentre.littlehotelier.com/en/articles/8673827-front-desk-manage-rates-availability-and-restrictions-in-the-inventory-grid)) |
| Parar vendas apenas num canal | **Channel Manager > Inventory**, botão **Channels** da tarifa e **Stop Sell** ([guia](https://helpcentre.littlehotelier.com/en/articles/8673615-add-or-remove-stop-sells-for-specific-channels)) |
| Fechar chegadas apenas num canal | **Channel Manager > Inventory**, se a sua conta permitir editá-las. O guia da linha acima só cobre vendas |
| Quartos e respetivos detalhes | **Front Desk > Setup > Property & Room Settings > Rooms & Rates** ([guia](https://helpcentre.littlehotelier.com/en/articles/8851270-create-edit-or-delete-room-types-in-front-desk)) |
| Textos e idiomas da página de reservas | **Direct Booking > Setup > Property** ([guia](https://helpcentre.littlehotelier.com/en/articles/9427844-add-languages-and-translations)) |
| Códigos promocionais | **Direct Booking > Setup > Promotion Codes** ([guia](https://helpcentre.littlehotelier.com/en/articles/8673900-set-up-and-manage-promotion-codes)) |

**Channel Manager** e **Direct Booking** abrem-se a partir de **My Apps**. Os guias são os oficiais e os menus podem variar um pouco consoante a conta.

## O que a sua IA pode alterar e até onde vai

Esta é a tabela que convém ter à mão:

| O que pede | Chega ao Little Hotelier? | O que deve saber |
|---|---|---|
| Escrever o preço de algumas noites | **Sim, de imediato** | Até 200 noites individuais por pedido. Não altera o preço de uma tarifa derivada, como uma não reembolsável calculada a partir de outra |
| Abrir ou fechar chegadas e partidas | **Sim, de imediato** | As tarifas derivadas abrem ou fecham juntamente com o quarto. Se não tiver conseguido ler essa noite antes, recusa-se a alterá-la |
| Alterar a estadia mínima | **Sim, se a gerir aqui** | Precisa de ativar **Gerir a estadia mínima** em **Chegadas, partidas e estadias** |
| Parar ou reabrir vendas num canal | **Vai para a SiteMinder** | Até 180 dias por pedido. Precisa de acesso ao gestor de canais |
| Fechar chegadas ou partidas num canal | **Vai para a SiteMinder** | O Hostelworld não suporta esta opção. Depois, cada noite volta a ser lida para confirmar se mudou |
| Guardar um preço fixo para uma noite | **Ainda não** | É uma regra. Só lá chega quando recalcular e aplicar os preços |
| Alterar regras de preços ou concorrentes | **Não** | Altera cálculos futuros, não os preços de hoje |
| Descrições, traduções, detalhes dos quartos | **Não** | Ficam guardados no Hotelier Tools. Passa-os para lá copiando e colando |
| Criar ou pausar códigos promocionais | **Não conte com isso** | Não o testámos em ambiente real. Faça-o à mão, em **Promotion Codes** |

A SiteMinder é a empresa por trás do Little Hotelier, e o seu gestor de canais é o **Channel Manager** que abre na sua conta. Se CTA, CTD e Stop Sell se misturam todos, estão explicados em [como fechar chegadas, partidas e vendas](/blog/little-hotelier-cta-ctd-stop-sell).

### Calcular um preço não é aplicá-lo

É fácil baralhar-se aqui, porque há três passos distintos:

1. **A regra** diz o que pretende. Por exemplo, «o Duplo a 95 € a 4 de junho».
2. **O cálculo** transforma as regras num preço recomendado para cada noite.
3. **Aplicar** escreve esse preço no Little Hotelier.

A IA consegue fazer os três, mas um não arrasta o seguinte consigo. Se ela disser «guardado», pergunte onde.

::screenshot{src="/images/blog/demo/en/pricing-settings-arrivals-departures-stays.webp" alt="Página Chegadas, partidas e estadias na demonstração do Hotelier Tools, com a regra Sem chegadas, os dias da semana, um campo para datas específicas e o texto a avisar que nada aqui escreve no Little Hotelier" caption="Uma página de regras. O que guarda aqui altera propostas futuras e nada é escrito no Little Hotelier até aplicar." path="/pricing/settings/restrictions"}
::

### As descrições não chegam sozinhas à página de reservas

A sua IA pode corrigir ou traduzir uma descrição e guardá-la no Hotelier Tools. A partir daí, a IA que redige respostas a hóspedes passa a usá-la, mas a sua página de reservas continua igual. A publicação direta no Little Hotelier vem desativada de origem e não a testámos em ambiente real. Os passos completos estão em [como traduzir a descrição do seu hotel](/blog/translate-property-description-little-hotelier).

## O que não consegue alterar

**Faz-se no Little Hotelier:**

- criar tipos de quarto, tarifas ou extras
- impostos, camas, fotografias, utilizadores e ligações de canais
- cancelar uma reserva, alterar as datas ou marcar alguém como não comparência

Não existem ferramentas criadas para nada disto. Mas com **Acesso total**, a sua IA também vê algumas ferramentas técnicas que não verificam o que lhes envia. Se quer ter a certeza de que não mexe numa reserva, use **Só leitura**.

**Não pode ser escrito canal a canal:** preço e estadia mínima. O preço de cada canal vem da sua tarifa no Little Hotelier mais a regra desse canal. Se quiser mexer no Booking.com, mexe na tarifa ou na regra.

**Decidido por uma pessoa no Hotelier Tools:** ligar o **Piloto automático** de preços ou abrir o **Portal do hóspede**.

**Bloqueado por predefinição para uma IA externa:** reembolsar dinheiro, emitir ou reenviar uma fatura, criar uma ligação de pagamento, submeter o inquérito do INE (o inquérito oficial de ocupação, para hotéis em Espanha), convidar alguém para a equipa e responder a um hóspede a partir da caixa de entrada.

## A sua própria IA ou o Chat de IA do Hotelier Tools?

Há duas formas de trabalhar, e comportam-se de maneira diferente precisamente onde mais importa:

| | A sua própria IA (Claude, ChatGPT…) | **Chat de IA** (`/chat`), em beta |
|---|---|---|
| Antes de uma alteração | Depende da sua aplicação. Se chamar uma ferramenta de escrita, executa-a | Aparece um cartão **Confirmação necessária** e nada acontece até premir **Confirmar e executar** |
| Reembolsar dinheiro ou emitir faturas | Bloqueado por predefinição | Com cartão |
| Quem fornece a IA | A sua conta do Claude ou do ChatGPT | O Hotelier Tools, se a IA estiver ativa no painel. Consome o seu crédito de IA |

Se a ideia de uma máquina mexer nos seus preços o deixa nervoso, use o Chat de IA para alterar coisas e a sua própria IA para fazer perguntas.

## Permissões: Só leitura ou Acesso total

Quando liga a sua IA, abre-se **Autorizar acesso MCP**. Há duas decisões a tomar aí:

- **O que pode fazer.** **Acesso total** vem marcado de início. Mude para **Só leitura** para começar: vê o que a sua função vê e não altera nada.
- **Expira após.** 30, 90, 180 ou 365 dias. Não se renova sozinho.

A permissão não pode ser alterada depois. Para passar de uma para a outra, volta a ligar.

::callout{type="warning" title="O que significa Acesso total"}
Com ele, a sua IA pode criar reservas, alterar preços, parar vendas, parar tarefas agendadas ou alterar a palavra-passe guardada do Little Hotelier, sempre dentro do que a sua função permite. Uma proposta escrita no chat é um hábito saudável, não um cadeado. O cadeado é **Só leitura**.
::

Por predefinição, o Proprietário, o Administrador e o Responsável podem ligar uma IA. A receção não pode, a menos que lhe dê essa permissão. As funções estão descritas em [quem pode fazer o quê na sua equipa](/blog/team-roles-permissions-little-hotelier).

Mais uma coisa: **Só leitura** limita a ligação com o Hotelier Tools. O seu início de sessão no Little Hotelier continua a poder alterar tudo dentro do Little Hotelier.

## Como fazer, passo a passo

### 1. Ligue a sua IA em modo Só leitura

Precisa de ter o Little Hotelier ligado em **Credenciais** (`/credentials`). O endereço do servidor está em **API e MCP > Configuração MCP** (`/developer/mcp-setup`):

`https://dashboard.hotelier.tools/api/mcp`

Os passos para cada aplicação estão no respetivo guia: [Claude](/blog/connect-claude-to-little-hotelier), [ChatGPT](/blog/connect-chatgpt-to-little-hotelier) ou [Gemini, Grok e Codex](/blog/connect-gemini-grok-codex-to-little-hotelier).

### 2. Peça primeiro uma proposta

Indique o quarto, as datas com o ano, o canal e o que não quer que seja tocado. «Subir o fim de semana» pode significar muitas coisas; «o Duplo, noites de 4 e 5 de junho de 2027, para 95 €» só pode significar uma.

### 3. Escolha como aplicar a alteração

- **Por si**, em **Configuração de preços** (`/price-recommendations`), com a proposta à frente.
- **Pelo Chat de IA**, com o respetivo cartão de confirmação.
- **Pela sua IA**, com uma nova ligação de **Acesso total** que expira após 30 dias. No Claude, abra o conector, vá a **Permissions** e defina as ferramentas de escrita como **Always ask**. Esta opção está a ser disponibilizada gradualmente nos planos pagos, pelo que pode ainda não a ter ([ajuda do Claude](https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork)).

### 4. Teste com uma noite lá para a frente

Um quarto, uma noite, a vários meses de distância. Se algo correr mal, tem tempo para corrigir antes de alguém reservar.

### 5. Confirme e feche

Veja o resultado no Little Hotelier. Se criou uma ligação de **Acesso total**, corte-a quando terminar, em **API e MCP > Chaves de API** (`/developer/api-keys`), com **Revogar**. A de **Só leitura** pode ficar.

## Exemplo: fim de semana de festas no Hostal Las Tinajas

O Hostal Las Tinajas é fictício, tal como os seus doze quartos e a proprietária, Marta. As festas decorrem de sexta-feira, 4, a domingo, 6 de junho de 2027. Com a sua IA em **Só leitura**, escreve:

::prompt{label="A sua IA, em Só leitura"}
Com o Hotelier Tools, consulte o Duplo para as noites de 4, 5 e 6 de junho de 2027. Quero 95 € na sexta e no sábado, sem chegadas no sábado, e sem chegadas no domingo apenas no Booking.com. Faça-me uma tabela com o que lá está agora, o que mudaria e onde fica escrito cada item. Não altere nada.
::

A tabela que recebe:

| Noite | Agora | Proposta | Onde fica escrito |
|---|---|---|---|
| Sexta-feira 4 | 78 €, chegadas abertas | 95 € | Little Hotelier |
| Sábado 5 | 82 €, chegadas abertas | 95 €, sem chegadas | Little Hotelier |
| Domingo 6 | 70 €, chegadas abertas | 70 €, sem chegadas no Booking.com | SiteMinder |

A Marta repara em duas coisas. Primeiro, fechar as chegadas de sábado no Little Hotelier não afeta só o Booking.com: aplica-se também ao seu site e aos outros canais que suportam esse fecho. Para ela está ótimo: quem chegar na sexta-feira pode ficar as duas noites. Segundo, a sua tarifa não reembolsável não aparece na tabela. É derivada: o preço é calculado a partir do Duplo e o fecho de sábado também a afeta.

Guarda a tabela com os preços antigos, caso queira voltar atrás. Depois aplica os preços e as chegadas no Chat de IA, revê o cartão e confirma. Pede o fecho do Booking.com à parte, para poder conferir cada coisa no sítio certo.

::callout{type="tip" title="Tem o piloto automático ligado?"}
Um preço escrito à mão pode mudar no cálculo seguinte. Se quiser que fique fixo, peça também para o guardar como preço fixo nessas noites e para manter os fechos como os definiu. Verá o preço fixo em **Definições de preços > Regras de datas** (`/pricing/settings/dates`).
::

## Cinco prompts para copiar

Altere o que está entre parênteses retos. Os primeiros quatro só leem. O quinto altera mesmo alguma coisa: precisa de **Acesso total** ou do Chat de IA.

::prompt{label="1. Noites que não se podem vender"}
Com o Hotelier Tools, diga-me que noites nos próximos 30 dias não podem ser reservadas para cada quarto e porquê: sem preço, sem chegadas, sem partidas ou não lidas.
::

::prompt{label="2. Regras em linguagem simples"}
Explique-me as minhas regras de preços como se tivesse acabado de entrar no hotel, e diga-me por que razão [quarto] tem esse preço recomendado para a noite de [data com ano].
::

::prompt{label="3. Descrições que se contradizem"}
Leia a descrição do meu alojamento, as descrições dos quartos e as minhas políticas. Há alguma contradição sobre horários, estacionamento, pequeno-almoço, camas ou animais de estimação? Faça-me uma lista e não altere nada.
::

::prompt{label="4. O que mudou"}
Mostre-me os preços escritos no Little Hotelier nos últimos 7 dias, com o valor antigo, o novo e o motivo.
::

::prompt{label="5. Apenas um canal"}
Quero fechar as chegadas no Booking.com para a noite de [data com ano] no quarto [quarto]. Primeiro mostre-me como está agora e espere que eu diga sim. Não mexa noutros canais nem noutras datas. Quando terminar, diga-me o que mudou realmente e o que não mudou.
::

Há mais ideias para o dia a dia em [prompts para usar o Little Hotelier com IA](/blog/ai-prompts-little-hotelier-recipes).

## Como confirmar que a alteração chegou ao Little Hotelier

Um «feito» da IA não chega. Veja aqui:

| O que alterou | Onde confirmar |
|---|---|
| Preço, chegadas, partidas, estadia mínima | **Front Desk > Inventory** no Little Hotelier |
| Vendas ou chegadas de um canal | **Channel Manager > Inventory** no Little Hotelier |
| Cada preço aplicado, com data e motivo | **Histórico e resultados** (`/pricing-log`) no Hotelier Tools |
| Descrições | A sua página de reservas, depois de as colar |

Quando a IA aplica preços, também segue um e-mail com as alterações para os destinatários dos relatórios, a menos que lhe peça para não o enviar. Se os aplicar a partir da página, marque primeiro **Enviar-me um email com estas alterações**.

## Limites

- A ligação com a sua IA e o Chat de IA estão em **beta**. A parte de preços está em **alfa**.
- Uma IA pode ler mal uma data ou um quarto. Leia a tabela antes de dizer sim.
- Não existe anulação automática.
- O que a sua IA lê passa para a empresa que a fornece. Não precisa de nomes de hóspedes para configurar nada, por isso não os peça.

::callout{type="info" title="Ferramenta independente"}
O Hotelier Tools não faz parte da SiteMinder, do Little Hotelier, da Anthropic nem da OpenAI, nem é aprovado por estas empresas. Liga-se através dos dados de acesso do próprio hotel ao Little Hotelier.
::

::demo-cta{path="/price-recommendations"}
::

Pode começar a usar o Hotelier Tools **grátis, sem cartão**: [crie a sua conta](https://dashboard.hotelier.tools/register), ou veja primeiro a [demonstração aberta](https://demo.hotelier.tools), que não precisa de registo.

## Resumo

- Uma IA pode alterar preços de noites específicas, chegadas e partidas no Little Hotelier. Os fechos por canal vão para a SiteMinder.
- As regras de preços e as descrições ficam no Hotelier Tools até as aplicar ou colar.
- Quartos, tarifas, impostos, fotografias e ligações continuam a ser alterados por si.
- Comece em **Só leitura**, peça uma tabela de antes e depois e teste com uma noite lá para a frente.
- Confirme sempre em **Inventory**. Se não estiver lá, não chegou.
