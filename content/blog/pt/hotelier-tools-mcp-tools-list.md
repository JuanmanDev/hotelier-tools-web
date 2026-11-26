---
title: "Ferramentas MCP da Hotelier Tools: o que um assistente de IA pode ler e o que pode alterar (leitura vs escrita)"
seoTitle: "Lista de ferramentas MCP da Hotelier Tools: ler vs escrever"
description: "Os tipos de ferramentas do servidor MCP da Hotelier Tools para Claude, ChatGPT e Cursor: leitura, escrita, ações só no painel e como ver a lista em direto."
date: 2026-11-26
category: ai
tags: [mcp, ferramentas, assistente de ia, claude, chatgpt, cursor, little hotelier, permissões]
keywords: [ferramentas mcp hotelier tools, lista de ferramentas servidor mcp hotel, ferramentas mcp little hotelier, claude little hotelier ferramentas, chatgpt little hotelier mcp, ferramentas mcp leitura vs escrita hotel, check_availability mcp, list_arrivals ferramenta mcp]
feature: api-mcp
demoPath: /developer/mcp-setup
cover: /images/blog/demo/en/mcp-setup.webp
coverAlt: "Página de configuração do MCP na Hotelier Tools com o endereço do servidor, o marcador da chave e os separadores de configuração de clientes"
faq:
  - q: "Quantas ferramentas tem o servidor MCP da Hotelier Tools?"
    a: "Mais de 100 ferramentas de hotel, no final de novembro de 2026. A lista em direto muda com as versões, por isso peça ao seu cliente que liste as ferramentas ou consulte a página de configuração do MCP."
  - q: "Que ferramentas só leem dados?"
    a: "Os exemplos incluem list_arrivals, check_availability, list_room_types, list_hotel_mail_messages, list_hotel_mail_addresses, list_expedia_payment_requests e get_cancellation_policy. Os nomes dizem o que fazem e não alteram nada."
  - q: "Que ferramentas alteram dados?"
    a: "Os exemplos incluem apply_reservation_changes, apply_price_recommendations, set_channel_stop_sell, create_payment_link, request_expedia_payments e rotate_hotel_mail_address. Uma escrita é executada quando a ferramenta é chamada."
  - q: "Um assistente de IA pode enviar uma fatura a um hóspede?"
    a: "Não através do MCP. O envio de faturas por email aos hóspedes, os reembolsos, a submissão do inquérito do INE, os convites de equipa, o envio de links aos hóspedes por email, a resposta às perguntas do Booking.com e a verificação da lista de espera que envia mensagens aos hóspedes são só no painel."
  - q: "Como impeço um agente de fazer alterações?"
    a: "Use uma chave só com permissões de leitura e diga ao agente, nas instruções, para usar ferramentas de leitura. Uma chave não pode fazer mais do que a pessoa por trás dela está autorizada a fazer, por isso as permissões são o verdadeiro controlo."
---

Quando liga o Claude, o ChatGPT ou o Cursor à Hotelier Tools, o assistente recebe uma lista de ferramentas. Cada ferramenta tem um nome, uma descrição simples e as entradas que aceita. Este artigo explica os tipos de ferramentas do servidor, dá exemplos das de leitura e de escrita, lista as ações reservadas ao painel e mostra como verificar você mesmo a lista em direto.

Se ainda não ligou, siga [o guia de configuração do MCP](/blog/little-hotelier-mcp-claude-code-cursor-vscode). Para a diferença entre o servidor e uma simples chamada REST, leia [o que é um servidor MCP](/blog/what-is-mcp-server-hotels).

## Quantas ferramentas há?

O servidor MCP da Hotelier Tools oferece mais de 100 ferramentas de hotel. Esse número muda à medida que se acrescentam funcionalidades, por isso não conte com ele para um plano de longo prazo. Peça ao seu cliente que liste as ferramentas ou abra a página de configuração do MCP no painel, que mostra o que a sua chave pode usar.

## Ferramentas de leitura: seguras para perguntar à vontade

As ferramentas de leitura devolvem informação e não alteram nada. Use-as para perguntas, relatórios e verificações. Exemplos:

| Ferramenta | O que o assistente pode obter |
|---|---|
| `list_arrivals` | Hóspedes com check-in previsto num intervalo de datas, com estado e situação do pagamento |
| `check_availability` | Se os tipos de quarto estão livres num intervalo de datas |
| `list_room_types` | Os tipos de quarto e os seus nomes |
| `list_hotel_mail_messages` | Mensagens que chegaram ao endereço de faturas da propriedade |
| `list_hotel_mail_addresses` | Os endereços que recebem o correio do hotel |
| `list_expedia_payment_requests` | Pedidos de pagamento do Expedia Collect e o seu estado |
| `get_cancellation_policy` | A política de cancelamento que se aplica a uma reserva |

As ferramentas de leitura são o padrão certo para um assistente. Pergunte-lhe coisas como "que chegadas desta semana ainda não têm quarto atribuído?" e confirme a resposta com o painel nas primeiras vezes.

## Ferramentas de escrita: são executadas quando chamadas

As ferramentas de escrita alteram dados no Little Hotelier ou enviam algo a um hóspede. Exemplos:

| Ferramenta | O que altera |
|---|---|
| `propose_reservation_changes` | Mostra um antes e um depois de uma reserva. Por si só não altera nada. |
| `apply_reservation_changes` | Aplica a alteração proposta. Exige `confirmed: true`. |
| `apply_price_recommendations` | Escreve no Little Hotelier os preços recomendados |
| `set_channel_stop_sell` | Para ou reabre as vendas num canal |
| `create_payment_link` | Cria um link de pagamento que um hóspede pode usar |
| `request_expedia_payments` | Pede ao Expedia que cobre o pagamento |
| `rotate_hotel_mail_address` | Substitui o endereço de faturas da propriedade |

O fluxo das reservas tem dois passos por conceção. Peça uma proposta, leia o antes e o depois e só depois aplique com confirmação. Faça disto um hábito com qualquer ferramenta que escreva.

::callout{type="warning" title="Sem cartão de aprovação fora do painel"}
No painel, uma alteração espera que uma pessoa a aprove. Quando o Claude, o ChatGPT ou o Cursor chama uma ferramenta de escrita, é executada de imediato. A confirmação dentro da sua aplicação de IA é a única verificação, por isso mantenha-a ativa e não use modos de execução automática com este servidor.
::

## Ações só no painel

Algumas ações ficam fora do servidor MCP de propósito, porque chegam a hóspedes ou a autoridades e exigem que uma pessoa carregue no botão. À data de escrita, são:

- enviar faturas por email aos hóspedes
- reembolsos
- submeter o inquérito do INE
- convites de equipa
- enviar links aos hóspedes por email
- responder às perguntas do Booking.com
- a verificação da lista de espera que envia mensagens aos hóspedes

Se precisar de uma destas a partir de código, a REST API tem as suas próprias regras. Leia [o guia da API de faturas](/blog/hotel-api-invoices-pdf-download) antes de automatizar qualquer coisa que envie algo a um hóspede.

## As permissões decidem o que uma ferramenta pode fazer

Uma ferramenta não é uma permissão. Uma chave transporta as permissões da pessoa que a criou, numa propriedade. Uma chave da receção pode listar chegadas, mas não pode aplicar preços se o seu perfil não o permitir. Por isso, a configuração mais segura é:

1. Crie uma chave para o assistente, com o nome da aplicação, como `claude-desk`.
2. Dê à pessoa por trás dela apenas o perfil de que a tarefa do assistente precisa.
3. Verifique que o assistente recebe um erro de permissão claro quando tenta algo fora desse perfil.

## Como ver a lista em direto

- No seu cliente de IA, peça-lhe que liste as ferramentas disponíveis do servidor da Hotelier Tools. Todos os clientes MCP as mostram.
- Abra a página de configuração do MCP no painel para ver o endereço atual e os marcadores da chave.
- Leia a descrição de cada ferramenta antes de a usar pela primeira vez.

## Resumo

- Mais de 100 ferramentas; leia a lista em direto em vez de confiar numa contagem.
- As ferramentas de leitura são seguras para perguntas. As de escrita são executadas assim que são chamadas.
- As alterações de reservas são em dois passos: propor e depois aplicar com `confirmed: true`.
- Algumas ações ficam no painel de propósito.
- As permissões da chave são o verdadeiro limite, por isso delimite-as.

A seguir: [exemplos de prompts para assistentes de IA](/blog/ai-prompts-little-hotelier-recipes) e [a comparação entre MCP e REST](/blog/webmcp-vs-mcp-vs-rest-api-which-to-use).
