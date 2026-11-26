---
title: "A IA lê as suas faturas de fornecedores: como a API de faturas recebidas as carrega, extrai e exporta"
seoTitle: "IA para ler faturas de fornecedores em hotéis (API, 2026)"
description: "Como a Hotelier Tools usa IA para ler faturas de fornecedores, o que faz a API de faturas recebidas, como carregar um PDF por código e o que verificar."
date: 2026-11-26
category: ai
tags: [ia, faturas, faturas de fornecedores, contabilidade, api, automatização, operações do hotel]
keywords: [ia faturas fornecedores hotel, faturas de fornecedores hotel ia, api faturas recebidas, ler fatura com ia hotel, automatização contabilidade hotel ia, exportar faturas fornecedores contabilista hotel, faturas recebidas hotelier tools]
feature: invoicing
demoPath: /developer/rest-api
cover: /images/blog/demo/en/supplier-invoices-review-iban-warning.webp
coverAlt: "Revisão de fatura de fornecedor na Hotelier Tools com um cartão de aviso de IBAN que sinaliza uma conta bancária alterada em relação a faturas anteriores do mesmo fornecedor"
faq:
  - q: "O que lê a IA, na prática, de uma fatura de fornecedor?"
    a: "O nome do fornecedor, o número da fatura, as datas, os montantes e as linhas de imposto, e os dados bancários, que são comparados com faturas anteriores do mesmo fornecedor. Os campos extraídos são mostrados para revisão. Nada é definitivo até uma pessoa o confirmar."
  - q: "Como envio uma fatura para o sistema por API?"
    a: "Use POST /received-invoices/upload como dados de formulário multipart com um campo file. Exige received_invoices.manage. Depois leia o resultado por ficheiro e os campos extraídos. O carregamento é uma escrita, por isso verifique primeiro se há duplicados."
  - q: "Posso exportar as faturas de fornecedores para o meu contabilista?"
    a: "Sim. POST /received-invoices/export constrói a exportação de um período. A especificação lista os campos do pedido, por isso consulte-os antes de criar o script."
  - q: "O que acontece se a conta bancária de uma fatura mudar?"
    a: "A Hotelier Tools sinaliza-o com um aviso de IBAN. É a verificação mais importante: uma conta bancária alterada numa fatura é um sinal comum de fraude de pagamento."
  - q: "A IA substitui o contabilista?"
    a: "Não. Poupa escrita e organiza documentos. O contabilista ou o proprietário continua a decidir o que é lançado, e a exportação só é tão boa quanto a revisão."
---

As faturas de fornecedores são a papelada que nunca acaba: roupa de cama, limpeza, serviços, comissões de reservas e software, tudo a chegar por email em PDF. A Hotelier Tools consegue pegar nesses ficheiros, lê-los com IA, mostrar-lhe os campos que encontrou, sinalizar o que for estranho e exportar um conjunto limpo para o seu contabilista. Este artigo explica como esse fluxo funciona, o que a API de faturas recebidas acrescenta e as verificações que deve continuar a fazer por si.

Se quer a parte do email da configuração, leia [faturas de fornecedores por email](/blog/supplier-invoices-by-email) e [o guia do endereço de email do hotel](/blog/hotel-email-address).

## O fluxo em quatro passos

1. **As faturas chegam.** Os fornecedores enviam-nas para o endereço de faturas do hotel. Cada email é guardado para que o ficheiro original possa ser verificado mais tarde.
2. **A IA lê o PDF.** Extrai o fornecedor, o número da fatura, as datas, os montantes líquidos e de imposto, o total e os dados bancários.
3. **Você revê.** Os campos aparecem junto ao documento. Pode corrigi-los, e a correção é o que o sistema guarda.
4. **Você exporta.** Uma exportação por período, como um trimestre, dá ao contabilista os PDF e uma lista com os campos.

::screenshot{src="/images/blog/demo/en/supplier-invoices-review-iban-warning.webp" alt="Ecrã de revisão de fatura de fornecedor com um cartão de aviso de IBAN a indicar que a conta bancária difere de faturas anteriores deste fornecedor" caption="Uma conta bancária alterada é sinalizada antes de se pagar o que quer que seja. Essa verificação é a razão para manter a revisão no processo." path="/invoices"}
::

## O que a API acrescenta

O grupo de faturas recebidas da [REST API](/blog/hotelier-tools-openapi-rest-api-reference) cobre os mesmos passos para código:

- **Carregar.** `POST /received-invoices/upload` aceita até 10 ficheiros por pedido (PDF, PNG, JPEG, WebP ou XML), exige `received_invoices.manage` e devolve um resultado por ficheiro. Cada resultado indica se o ficheiro foi criado, já tinha sido adicionado, foi ignorado antes ou recusado, com um código de motivo.
- **Ler.** O estado e os campos extraídos são devolvidos, para que veja o que a IA encontrou.
- **Exportar.** `POST /received-invoices/export` constrói o pacote para um contabilista a partir do período que escolher.

O grupo tem 19 operações no total, incluindo alterações de estado, uma chamada de estado em massa e as rotas da caixa de correio. Consulte o OpenAPI JSON para os nomes exatos dos campos antes de escrever um analisador.

## Carregar um PDF a partir de código

```bash [curl]
curl -s -X POST "https://dashboard.hotelier.tools/api/v1/received-invoices/upload" \
  -H "Authorization: Bearer $HT_API_KEY" \
  -F "file=@./supplier-invoice-march.pdf"
```

Use `-F` aqui porque está a enviar um ficheiro local a sério. Leia a resposta, guarde o ID e verifique o estado antes de assumir que foi processada. Ler uma fatura demora um momento, por isso não consulte mais depressa do que uma vez de poucos em poucos segundos.

::callout{type="warning" title="Verifique antes de carregar outra vez"}
Um carregamento é uma escrita. Se o mesmo PDF entrar duas vezes, fica com dois registos. Antes de um script carregar, compare o hash do ficheiro ou o número da fatura com o que já tem e use o endpoint de listagem para confirmar.
::

## O que a IA pode errar

Trate os campos extraídos como um primeiro rascunho:

- **Montantes com várias taxas de imposto.** As linhas com taxas de IVA diferentes são onde os erros se concentram. Confirme os totais com o PDF.
- **Datas e números de fatura em formatos invulgares.** Uma data lida como o dia errado no formato de um fornecedor passa facilmente despercebida.
- **Páginas manuscritas ou digitalizadas.** Digitalizações de baixa qualidade reduzem a precisão. Digitalize de novo ou peça ao fornecedor uma cópia digital.
- **Faturas de várias páginas.** Confirme que o número de páginas coincide com o que vê.

## Dados bancários e fraude

A verificação mais valiosa não é o montante. É a conta bancária. Os burlões enviam faturas com aspeto genuíno mas com um IBAN novo, e a equipa paga-as. A Hotelier Tools compara a conta de cada fatura com as faturas anteriores do mesmo fornecedor e mostra um aviso de IBAN quando muda.

Quando esse aviso aparecer:

1. Não pague ainda.
2. Ligue ao fornecedor para um número que já tinha, não para um impresso na nova fatura.
3. Só atualize a conta bancária guardada depois dessa chamada.

Leia [o guia de mensagens de burla](/blog/hotel-scam-messages) para outros padrões a que deve estar atento.

## Quem faz o quê

| Tarefa | IA | Pessoa |
|---|---|---|
| Organizar as faturas da caixa de correio | Sim | Confirmar o fornecedor quando é novo |
| Extrair campos | Sim | Verificar totais e imposto |
| Sinalizar alterações bancárias | Sim | Verificar por telefone |
| Decidir o que é lançado | Não | Sim |
| Aprovar o pagamento | Não | Sim |

## Resumo

- A IA lê PDF de fornecedores e mostra os campos para revisão; não lança nem paga nada.
- A API de faturas recebidas carrega, lê e exporta; os carregamentos são escritas, por isso verifique duplicados.
- Reveja sempre os totais, as linhas de imposto e, sobretudo, qualquer aviso de IBAN.
- Exporte um período de cada vez para o contabilista.

A seguir: [como a IA revê os emails que o seu hotel recebe](/blog/ai-review-hotel-emails-api) e [o guia de autenticação da API](/blog/hotel-api-authentication-api-keys).
