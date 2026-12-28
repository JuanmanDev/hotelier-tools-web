---
title: "Como transferir todas as faturas do Little Hotelier de uma vez e criar um mês inteiro num só passo"
seoTitle: "Transferir todas as faturas do Little Hotelier de uma vez"
description: "Crie um mês de faturas do Little Hotelier de uma vez sem enviar e-mails aos hóspedes, reveja os erros e envie o trimestre ao contabilista num ZIP."
date: 2026-10-03
updated: 2026-12-28
category: invoicing
tags: [faturas, contabilidade, little hotelier, imposto trimestral, zip]
keywords: [transferir todas as faturas little hotelier, relatório de faturas little hotelier, exportar faturas little hotelier, fatura little hotelier, faturação little hotelier, criar todas as faturas do hotel num mês, faturas trimestrais hotel contabilista]
feature: invoicing
demoPath: /invoices
cover: /images/blog/demo/en/invoices-by-quarter.webp
coverAlt: "Página Faturas no Hotelier Tools com 66 faturas no total, T4 e T3 2026 cada um com os botões Pré-visualizar CSV e ZIP, e setembro de 2026 aberto como tabela com números de fatura, hóspedes, NIF, datas de check-out e totais"
featured: true
faq:
  - q: "O Little Hotelier permite transferir todas as faturas em PDF de uma só vez?"
    a: "Sim, as que já existem. Vá a Front Desk > Reports > Invoices, filtre as datas, clique em Download invoice PDFs e depois em Download zip. O Little Hotelier pede primeiro confirmação por autenticação multifator."
  - q: "Se gerar um mês inteiro de faturas, os hóspedes recebem um e-mail?"
    a: "Não. Gerar por datas no Hotelier Tools cria as faturas e arquiva-as, mas não envia nada a ninguém. O botão Emitir fatura na página Erros é diferente: esse envia mesmo a fatura por e-mail ao hóspede."
  - q: "Posso transferir um ZIP apenas de um mês?"
    a: "No Hotelier Tools, o ZIP é por trimestre, segundo a data de check-out. Para um único mês, pode transferir as faturas uma a uma a partir desse mês ou usar o relatório Invoices do Little Hotelier com as datas exatas, que inclui as faturas já existentes."
  - q: "O Hotelier Tools altera a numeração ou o modelo das minhas faturas?"
    a: "Não. O Hotelier Tools pede ao Little Hotelier para gerar cada fatura, pelo que o documento é o do próprio Little Hotelier, com a sua numeração, logótipo e aspeto definidos em Customize invoices."
  - q: "O que acontece às faturas canceladas na exportação?"
    a: "No Little Hotelier, uma fatura final cancelada passa para Older invoices com o estado Cancelled e os seus dados continuam a aparecer nas exportações. Avise o seu contabilista para que a receita não seja contada duas vezes."
  - q: "Posso experimentar o Hotelier Tools sem pagar?"
    a: "Sim. Começa grátis e não precisa de cartão. Se quiser apenas ver primeiro como funciona, a demonstração aberta funciona sem registo e usa dados fictícios."
---

Se o seu pequeno hotel, casa de hóspedes ou B&B usa o Little Hotelier, pode transferir num único ZIP todas as faturas que **já existem**: abra **Front Desk > Reports > Invoices**, filtre as datas e clique em **Download invoice PDFs**. As que ninguém chegou a criar não aparecem nesse ZIP, e é para isso que serve a segunda metade deste guia: criar um mês inteiro de faturas de uma só vez, sem enviar um único e-mail aos hóspedes, e entregar o trimestre ao seu contabilista.

O problema costuma surgir no dia 4 do mês seguinte. A receção fez todos os check-outs, mas só se emitiu fatura quando algum hóspede pediu. O seu contabilista quer todas. E abrir quarenta reservas para criar quarenta faturas não é a segunda-feira que alguém deseja.

## Como transferir as faturas que já existem no Little Hotelier

Em dezembro de 2026, o centro de ajuda do Little Hotelier descreve três formas de obter faturas. A mais adequada depende do que o seu contabilista pede.

| Método | O que obtém | O senão |
|---|---|---|
| Relatório de faturas | Um ZIP com os PDF das faturas ou uma lista em CSV | Só inclui faturas que já existem |
| Relatório de contabilidade | Um CSV pensado para importar no programa de contabilidade | Só inclui faturas marcadas como finais |
| Uma reserva de cada vez | Um PDF (Print ou Save as PDF) | Lento para um mês inteiro |

### O relatório de faturas (PDF num ZIP)

1. Abra os relatórios em **My Apps > Front Desk > Reports** e clique em **Invoices**.
2. Escolha o intervalo de datas. Verifique a que data se refere o filtro: a página de ajuda fala em **Reservation date** para o relatório e **Stay date** para transferir os PDF, e os dois não devolvem a mesma lista.
3. Se quiser, filtre por **Invoice status** e **Payment status** e, para aplicar os filtros, clique em **Apply**.
4. Clique em **Download invoice PDFs** e depois em **Download zip**.
5. Confirme o pedido de autenticação multifator. O ZIP é transferido.

**Export**, no mesmo relatório, devolve um CSV em vez do ZIP. Fonte: [How to run an Invoice report](https://helpcentre.littlehotelier.com/en/articles/14390555-how-to-run-an-invoice-report).

Se todas as suas faturas já estiverem criadas, não precisa de mais nada. Mesmo: este é o caminho mais curto.

### O relatório de contabilidade e reservas individuais

Em **My Apps > Front Desk > Reports > Accounting**, escolhe as datas — que aqui correspondem às datas de criação das faturas — e clica em **Export**. Obtém um CSV com contacto, número de fatura, datas, valores e códigos de imposto. Só entram as faturas **marcadas como finais**, e a importação do ficheiro é feita manualmente ([centro de ajuda](https://helpcentre.littlehotelier.com/en/articles/8672956-accounting-export-invoices-marked-as-final)).

Para uma única fatura, abra a reserva, clique em **Print**, escolha **Invoice** e selecione **Save as PDF** ([centro de ajuda](https://helpcentre.littlehotelier.com/en/articles/8673812-generate-print-and-email-a-guest-invoice)). Se faz isto com frequência, o script gratuito [Extra Invoice Print Button](/tools/ui/extra-invoice-print-button) coloca uma ligação direta de impressão na reserva.

### O que a exportação não faz

- **Não cria as faturas em falta.** O centro de ajuda descreve como criá-las uma a uma (separador **Invoices** > **Generate invoice**). Uma estadia em que ninguém clicou não entra no ZIP, e o ZIP não avisa.
- **Não impede duplicados.** Cada pedido de geração cria um novo documento no Little Hotelier. Se duas pessoas faturarem a mesma estadia, o seu contabilista recebe duas faturas onde espera apenas uma.
- **Não impede faturas antecipadas.** Uma fatura emitida antes do check-out fica desatualizada assim que se adiciona um extra. Corrigi-la obriga a outro documento: em Espanha, uma *factura rectificativa* (uma fatura retificativa).

## Como criar um mês inteiro de faturas de uma só vez

O Hotelier Tools é um painel que se liga ao Little Hotelier com os seus próprios dados de acesso. A página **Transferir faturas** (`/invoices`) lê as reservas de um período e pede ao Little Hotelier a fatura de cada estadia que cumpre as condições. As estadias que já tinham fatura não voltam a ser emitidas: o respetivo PDF fica apenas arquivado.

Se ainda não tem conta, comece por se registar e ligar o Little Hotelier em **Credenciais**. Depois, siga estes passos.

### 1. Escolha as datas

1. Abra **Transferir faturas** no menu e clique em **Gerar faturas**.
2. Em **Datas**, clique em **Mês passado**. Se não mexer em nada, o formulário sugere o mês atual até hoje.
3. Em **Tipo de data**, mantenha **Data de check-out**. Assim, uma estadia de 30 de dezembro a 2 de janeiro conta para janeiro.
4. Em **Idioma da fatura**, verifique em que idioma vão sair. As opções estão explicadas mais abaixo.

### 2. Verifique as condições

Dedique um momento a esta parte, porque algumas destas caixas escrevem no Little Hotelier. Não se trata de um relatório apenas de leitura.

| Caixa de seleção | Estado inicial | O que significa para si |
|---|---|---|
| **Check-out automático de reservas pendentes** | Assinalada | Se um hóspede ainda estiver em «checked-in» e a data de check-out já tiver chegado, a aplicação faz o check-out no Little Hotelier |
| **Marcar reservas pré-pagas da Expedia/OTA como pagas** | Assinalada | Regista o pagamento nas reservas que o portal de reservas (OTA) já cobrou |
| **Corrigir diferenças de arredondamento de cêntimos** | Segue as suas definições | Fecha um saldo residual de alguns cêntimos causado por arredondamentos |
| **Exigir um documento de identificação (NIF/passaporte)** | Assinalada | Uma estadia sem número de identificação não é faturada e vai para **Erros**. O NIF é o número de identificação fiscal em Espanha |
| **Recriar faturas existentes** | Desmarcada | Deixe assim: assinalada, cria faturas novas com novos números |
| **SÓ EXPORTAR: transferir um CSV de reservas** | Desmarcada | Deixe assim: com esta opção ativa, não é criada nenhuma fatura |

Se preferir fazer os check-outs ou registar os pagamentos dos portais de reservas manualmente, desmarque essas duas caixas antes de começar. Qualquer caixa que não esteja nesta tabela pode ficar como está.

A caixa do documento é a que mais facilmente surpreende. A fatura de um hóspede particular pode ser emitida em seu nome sem número de identificação, mas o formulário começa em modo estrito. Se muitos dos seus hóspedes particulares não tiverem DNI (o documento de identidade espanhol) nem outro número de documento na ficha, e o seu contabilista concordar, desmarque-a. Já uma fatura de empresa sem CIF (o número de identificação fiscal de uma empresa em Espanha) ou sem morada fiscal registada nunca é emitida.

### 3. Clique em Iniciar geração

Pode fechar a janela: o processo continua em execução e a página mostra o progresso. Só pode correr uma geração de cada vez por conta, pelo que um segundo clique por impaciência não resolve nada.

Quando terminar, aparece o cartão **Última geração**, com as faturas criadas e a ligação **Ver todos os erros**.

### O que esta execução não faz

- **Não envia e-mails aos hóspedes.** Nem um. Cria a fatura e arquiva-a. Se quiser que cada hóspede receba a sua, veja [como enviar a fatura no check-out](/blog/send-invoice-to-guest-at-checkout). Para um caso isolado, abra a reserva e use **Enviar de novo**: envia a mesma fatura, sem gerar um novo número.
- **Não fatura estadias sem check-in registado.** Se um hóspede dormiu no seu alojamento mas a reserva continua como «confirmed», aparece como «Sem check-out». Para evitar que volte a acontecer, leia [o que fazer quando um check-in fica por registar](/blog/forgotten-check-in-little-hotelier).
- **Não fatura check-outs futuros, cancelamentos nem no-shows.**
- **Não valida números fiscais junto da autoridade tributária espanhola.** Verifica apenas se têm o formato correto.
- **Não altera o seu modelo.** A numeração, o logótipo e o aspeto definidos em **Customize invoices** pertencem ao Little Hotelier.

::callout{type="info" title="Ferramenta independente"}
O Hotelier Tools não faz parte da SiteMinder nem do Little Hotelier, nem é aprovado por estas empresas. Liga-se através dos dados de acesso do seu próprio hotel no Little Hotelier.
::

## A lista de erros: o que falhou e o que fazer

Tudo o que não pôde ser faturado vai para **Erros** (`/invoices/errors`), uma linha por reserva com o motivo indicado. A página abre no trimestre atual. Durante as primeiras semanas de um novo trimestre, mostra o trimestre anterior, que é aquele que está a fechar.

::screenshot{src="/images/blog/demo/en/invoice-failures.webp" alt="Página Erros e problemas, de 1 de julho a 30 de setembro de 2026 com Copiar CSV, filtros por tipo de erro como Falta DNI, Pagamento pendente, Sem check-out e A transferência falhou, e uma tabela de reservas com ID da fatura, datas da estadia, total, etiqueta do erro, motivo (em espanhol nestes dados de demonstração) e ações" caption="Cada reserva com problema, com o motivo e as respetivas ações. Os motivos nesta demonstração estão em espanhol." path="/invoices/errors"}
::

### Um exemplo: dezembro no Hostal Los Tilos

A casa de hóspedes é fictícia, tal como os hóspedes. A 4 de janeiro, a Clara executa **Mês passado**. Estas são cinco das estadias:

| Estadia | O que a Clara vê | O que faz |
|---|---|---|
| Marta Ruiz, saiu a 3, 142,00 € | Fatura criada | Nada |
| Noah Nilsson, saiu a 9, 96,00 € | **Falta DNI** (sem número de documento) | Pede o documento ao hóspede e adiciona-o à reserva |
| Talleres Ficticios, S.L., saiu a 15, 310,00 € | **Falta DNI** | Pede à empresa o CIF e a morada fiscal registada |
| Camila Berg, saiu a 20, 188,00 € | **Sem check-out** | Ninguém marcou a chegada: corrige a reserva no Little Hotelier |
| Onur Marino, saiu a 28, 254,00 € | **Pagamento pendente** de 68,00 € | Verifica se foi pago em dinheiro e nunca chegou a ser registado |

O último caso tem um detalhe importante. Uma estadia com check-out feito e valor ainda por pagar pode aparecer em **Erros** e, ainda assim, ter fatura. Por isso, não tente fazer com que «faturas criadas mais erros» bata certo com o número de estadias. Nem sempre bate, e não se enganou a contar.

### A ordem que resulta

1. **Corrija o dado no Little Hotelier**: o documento, o pagamento ou o check-out.
2. **Clique novamente em Gerar faturas com as mesmas datas.** As estadias já faturadas não são duplicadas.
3. **Volte a percorrer Erros** e deixe apenas o que realmente não leva fatura, como um cancelamento.

Os botões da página ajudam, mas cada um tem a sua função.

- **Verificar se está resolvido** volta a ler a reserva e fecha a linha se o dado já lá estiver. Não faça desse clique o seu último passo: corrigir o dado não cria a fatura. Numa linha de «Sem check-out» cuja data já passou, também pode fazer o check-out do hóspede no Little Hotelier.
- **Marcar como resolvido** é apenas uma marcação sua. Também não cria nada.
- **Corrigir cêntimos** fecha um saldo residual de arredondamento.
- **Copiar CSV** dá-lhe a lista para partilhar com um colega.

::callout{type="warning" title="Emitir fatura envia mesmo um e-mail ao hóspede"}
O botão com o ícone de raio, **Emitir fatura**, cria a fatura para essa reserva e envia-a por e-mail ao hóspede. Use-o apenas quando for exatamente isso que pretende. Para fechar o mês sem enviar mensagens, volte a **Gerar faturas**.
::

## Como transferir o trimestre num único ZIP com resumo em CSV

As faturas aparecem agrupadas por trimestre e por mês. O botão **ZIP** está no trimestre, não no mês.

1. Clique em **Pré-visualizar CSV** e confira o resumo: número de fatura, data de check-out, total, NIF, reserva e nome.
2. Procure saltos ou repetições na numeração.
3. Clique em **ZIP**. Lá dentro vêm os PDF e o mesmo resumo em CSV. Se o Excel abrir tudo numa única coluna, importe o ficheiro e escolha a tabulação como separador.
4. Conte: o número de PDF deve coincidir com o número de linhas no CSV. Se não tiver sido possível ler algum PDF, esse ficheiro fica de fora do ZIP sem aviso. Transfira essa fatura a partir do respetivo mês com **Transferir fatura**.

::screenshot{src="/images/blog/demo/en/invoices-quarter-zip-downloaded.webp" alt="Página Faturas agrupada por trimestre, com os botões Pré-visualizar CSV e ZIP em T4 e T3 2026, a tabela de faturas de setembro de 2026 aberta e um aviso de pacote transferido a confirmar a transferência do pacote de faturas do T3 2026" caption="Cada trimestre tem o seu próprio ZIP com os PDF e um resumo em CSV. Um clique em ZIP transfere o trimestre inteiro." path="/invoices"}
::

Dois detalhes que poupam telefonemas:

- **É a data de check-out que define o trimestre**, não a data de emissão. Se emitir as faturas de dezembro em janeiro, ficam no T4 2026. Pergunte ao seu contabilista se, para ele, o que conta é a data da fatura.
- **Só entram as faturas arquivadas no Hotelier Tools.** Se uma estadia foi faturada à mão no Little Hotelier e nunca passou por uma execução, não estará lá. Gerar o mês inteiro arquiva essas também, exceto as que ficarem em **Erros** por falta do número de documento.

E para um único mês? Abra-o dentro do trimestre e transfira cada PDF com **Transferir fatura**. Se forem muitos, use o relatório **Invoices** do Little Hotelier: depois de as faturas estarem criadas, esse ZIP já as inclui.

::demo-cta{path="/invoices"}
::

## O que enviar ao contabilista em cada trimestre

Nenhum botão envia as faturas ao seu contabilista. Tem de transferir o ZIP e enviá-lo, o que lhe dá oportunidade de rever tudo antes. Esta rotina evita várias perguntas:

1. **Gere cada mês no início do seguinte**, quando os check-outs já estiverem todos fechados. Três revisões curtas custam menos do que uma longa.
2. **Limpe Erros** até ficarem apenas as estadias que não levam fatura.
3. **Transfira o ZIP** e compare os PDF com o CSV.
4. **Indique as faturas canceladas.** No Little Hotelier, uma fatura final cancelada passa para **Older invoices** com o estado Cancelled e os seus dados mantêm-se nas exportações ([centro de ajuda](https://helpcentre.littlehotelier.com/en/articles/8672961-mark-reservation-invoices-as-final)).
5. **Escreva três linhas** sobre o que os ficheiros não mostram.

A Clara, na nossa casa de hóspedes fictícia, escreve assim:

> Olá Andrés, envio em anexo as faturas emitidas relativas ao 4.º trimestre, agrupadas por data de check-out, com o resumo em CSV. Há uma fatura cancelada e substituída, relativa ao check-out de 12 de novembro. A Talleres Ficticios continua pendente, porque ainda não nos enviou o CIF.

Para hotéis em Espanha, isto alimenta a declaração trimestral de IVA, o [modelo 303](https://sede.agenciatributaria.gob.es/Sede/procedimientoini/G414.shtml). O CSV contém totais sem discriminação de IVA, pelo que serve como índice e não como livro de IVA. Se usa o VeriFactu (o sistema espanhol de faturação verificada), o Little Hotelier marca as faturas como finais ao enviá-las para a AEAT, a agência tributária espanhola ([centro de ajuda](https://helpcentre.littlehotelier.com/en/articles/15220249-mark-an-invoice-as-final-spain-with-verifactu)). O Hotelier Tools não tem nenhuma funcionalidade própria de VeriFactu, pelo que esse passo continua a ser feito no Little Hotelier. Noutros países com faturação eletrónica obrigatória, trate o ZIP como cópias para o seu arquivo e confirme as regras com o seu contabilista.

O seu contabilista também vai querer a outra metade: a lavandaria, a eletricidade, a comissão dos portais de reservas. É para isso que serve [a página de faturas recebidas](/blog/supplier-invoices-by-email). E, se precisar dos dados das reservas, veja [como exportar reservas para Excel](/blog/export-little-hotelier-reservations-excel).

## Em que idioma saem as faturas?

A sua preferência fica guardada em **Definições > Faturas** (`/settings/invoices`):

- **A partir do país do hóspede**: cada fatura usa o idioma do país indicado na morada do hóspede. Se o país faltar ou não for reconhecido, usa-se o idioma alternativo.
- **Sempre o mesmo idioma**: todas as faturas no mesmo idioma, seja quem for o hóspede.

Escolha o **Idioma alternativo** e clique em **Guardar alterações**. O limite para a correção de cêntimos está na mesma página.

Pode começar a usar o Hotelier Tools **grátis, sem cartão**: [crie a sua conta](https://dashboard.hotelier.tools/register) ou espreite primeiro a [demonstração aberta](https://demo.hotelier.tools), que não precisa de registo.

## Resumo

- O **Invoice report** do Little Hotelier reúne num ZIP as faturas que já existem. Se já as tiver todas, esse é o caminho mais curto.
- Para criar as que faltam num mês, abra **Transferir faturas**, clique em **Gerar faturas**, escolha **Mês passado** e verifique as condições.
- A execução não envia e-mails aos hóspedes. **Emitir fatura**, na página Erros, envia.
- Corrija o dado, volte a gerar para as mesmas datas e reveja **Erros**. As estadias já faturadas não são duplicadas.
- O ZIP é por trimestre, segundo a data de check-out. Compare os PDF com o CSV antes de enviar.
- Para evitar que se acumulem, [envie cada fatura no check-out](/blog/send-invoice-to-guest-at-checkout) ou veja [como reduzir a papelada num pequeno hotel](/blog/less-paperwork-small-hotel-guide). Tudo o que a funcionalidade faz está na [página de Faturação](/tools/bot/invoicing).
