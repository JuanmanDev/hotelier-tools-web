---
title: "Check-in online com o Little Hotelier: envie a ligação, veja quem já o fez e prepare o registo policial"
seoTitle: "Check-in online no Little Hotelier: ligações e estados"
description: "Envie uma ligação de check-in online às reservas do Little Hotelier, veja quem falta e, em Espanha, prepare a comunicação ao SES.Hospedajes."
date: 2026-11-25
updated: 2026-12-28
category: guests
tags: [check-in online, registo de hóspedes, ses hospedajes, chekin, hóspedes, little hotelier]
keywords: [check-in online little hotelier, ligação check-in online hotel, registo de hóspedes online hotel, check-in online ses hospedajes, chekin little hotelier, registo policial hóspedes online, link check-in hóspedes hotel, formulário check-in online alojamento local]
feature: guest-inbox
demoPath: /guest-register
cover: /images/blog/demo/en/daily-lists-arrivals.webp
coverAlt: "Lista de chegadas de 7 de novembro de 2026 no Hotelier Tools, com a coluna Check-in online: Emma Berg e Onur Marino aparecem ambos como Convidado, ou seja, já têm a ligação mas ainda não a preencheram"
faq:
  - q: "O Little Hotelier tem o seu próprio check-in online?"
    a: "Sim, dentro do Guest Engagement: formulários de check-in e ligação ao SES.Hospedajes, o sistema policial de registo de viajantes em Espanha, segundo o seu centro de ajuda em novembro de 2026. Confirme se o seu plano o inclui. Se já o usa, não precisa de um segundo check-in; escolha apenas uma via para não enviar a comunicação duas vezes."
  - q: "De que precisa o hóspede para fazer o check-in online?"
    a: "Da ligação, do telemóvel e do documento de identificação de cada viajante. Não instala nada nem cria conta. Antes de o formulário abrir, confirma o apelido ou a referência da reserva."
  - q: "A comunicação é enviada à polícia mal o hóspede termina?"
    a: "Não, por defeito não. Em Espanha, onde a comunicação é obrigatória, o check-in fica à espera no Registo de hóspedes até uma pessoa o rever e carregar em «Comunicar à polícia». Existe um modo automático, desativado, que só atua quando o Little Hotelier marca a estadia com o check-in feito."
  - q: "E se o hóspede perdeu a ligação?"
    a: "Carregue em «Enviar uma nova ligação por email». Segue para o endereço de e-mail da reserva e a anterior deixa de funcionar. Se a reserva não tiver e-mail, crie uma ligação para copiar e envie-a pelos seus meios."
  - q: "A fotografia do documento de identificação é enviada?"
    a: "Não. O telemóvel do hóspede lê a fotografia e preenche os dados; a fotografia não sai do telemóvel. A exceção é uma caixa opcional, desmarcada e separada, para ajudar a melhorar o leitor. Só aparece se o alojamento a disponibilizar, e o alojamento nunca recebe essas fotografias."
  - q: "Funciona na Catalunha ou no País Basco?"
    a: "Para enviar a comunicação, não: têm sistemas de registo próprios e esta ligação é com o SES.Hospedajes, gerido pelo Ministério do Interior de Espanha. A ligação de check-in e os dados do hóspede continuam a funcionar, mas terá de os comunicar pela via habitual."
---

O check-in online permite que os hóspedes das suas reservas no Little Hotelier introduzam os dados no telemóvel antes de chegar, em vez de o fazerem na receção com a mala na mão. Com o Hotelier Tools envia uma ligação por reserva, vê que chegadas ainda têm o check-in por fazer e, se o seu hotel ou alojamento estiver em Espanha, usa esses dados para preparar o *parte de viajeros* (a comunicação policial de viajantes).

Esta funcionalidade está em **alfa** e vem desativada por defeito. Eis como a ativar, o que o hóspede vê, o que significa cada estado e o que ainda não faz.

::callout{type="info" title="Ferramenta independente"}
O Hotelier Tools não está associado à SiteMinder nem ao Little Hotelier, nem tem o aval de qualquer deles. Liga-se com os dados de acesso do seu próprio hotel no Little Hotelier.
::

## O problema: quatro viajantes, quatro documentos e uma fila

São oito da noite. Chega uma família de quatro pessoas, há um casal atrás e o telefone está a tocar. Em Espanha tem de registar **todos** os viajantes, crianças incluídas, e comunicá-los nas 24 horas seguintes à chegada ([guia do registo de hóspedes](/blog/ses-hospedajes-little-hotelier)). Quatro pessoas significam quatro nomes, quatro datas de nascimento e uma morada que alguém soletra por cima do barulho.

Se esses dados chegarem preenchidos de casa, na receção só resta confirmar os documentos e entregar a chave.

## Como se faz hoje

Há três caminhos habituais, e nenhum é mau:

- **À mão.** Pede o documento, introduz os dados e carrega a comunicação no site do Ministério. Funciona. O limite é a fila.
- **Com o Little Hotelier.** O módulo Guest Engagement inclui formulários de check-in e pode enviar os dados para o SES.Hospedajes, o sistema do Ministério do Interior para hotéis em Espanha. Em novembro de 2026 configura-se em **Guest Engagement > Check-in > Settings** ([centro de ajuda](https://helpcentre.littlehotelier.com/en/articles/10303885-how-to-connect-automated-compliance-reporting-to-ses-hospedajes-platform)). Confirme se o seu plano o inclui.
- **Com um serviço à parte**, como o Chekin, que [se liga ao Little Hotelier](https://helpcentre.littlehotelier.com/en/articles/8674162-connecting-to-chekin).

::callout{type="warning" title="Uma só via para a comunicação"}
Se já envia comunicações com o Guest Engagement ou o Chekin, não ative outra ferramenta que também as envie. Decida qual delas faz a comunicação e use as outras apenas para consulta.
::

## Como ativar no Hotelier Tools

1. No menu, abra **Registo de hóspedes > Definições do registo** (`/guest-register/settings`).
2. Ative **Check-in online**.
3. Se está em Espanha e pretende comunicar a partir daqui, preencha **Ligação ao SES.Hospedajes**: código de arrendador, código de estabelecimento e o nome de utilizador e a palavra-passe do serviço web. Deixe **Ambiente** em **Teste (pruebas)** e carregue em **Testar a ligação**.
4. Guarde as alterações.

O passo 3 pode esperar. Sem esses códigos, os hóspedes podem na mesma fazer o check-in e consegue ver os dados; a única coisa que não pode fazer é enviar a comunicação a partir da aplicação.

## Enviar a ligação

### Uma de cada vez, ou todas as chegadas juntas

Abra **Registo de hóspedes** (`/guest-register`). No topo escolhe os dias: **Hoje**, **Amanhã**, **Próximos 7 dias** ou **Últimos 7 dias**. Cada chegada sem ligação tem um botão **Convidar**, que a envia para o e-mail da reserva. Para várias ao mesmo tempo, assinale as caixas e carregue, por exemplo, em **Convidar (6)**.

A reserva não tem e-mail, ou prefere enviar por outro meio? Use **Criar ligação para copiar**. Só é mostrada uma vez, por isso copie-a logo nesse momento.

### Deixar que siga sozinha

Nas definições, em **Emails aos hóspedes**, pode ativar:

- **Enviar a ligação de check-in automaticamente por email.** Por defeito, 3 dias antes da chegada a partir das 9:00. Pode escolher entre 1 e 14 dias. Cada reserva recebe apenas um convite.
- **Um lembrete na véspera da chegada.** Apenas para quem ainda não fez o check-in. Leva uma nova ligação que substitui a anterior.
- **Mensagem para o hóspede.** Até 600 caracteres. Por exemplo: «A receção fecha às 22:00. Se chegar mais tarde, avise-nos.»

O idioma do e-mail é definido **Conforme o país do hóspede**, ou pode fixar um idioma. A sua mensagem não é traduzida automaticamente: escreve-a em cada idioma que quiser.

Dois detalhes que evitam dores de cabeça. Os convites automáticos seguem sempre para o e-mail da reserva. Se não houver e-mail, nada é enviado e a chegada mostra um aviso amarelo.

## O que o hóspede vê no telemóvel

1. Abre a ligação e **confirma a sua identidade** com o apelido ou a referência da reserva. Esta pergunta vem ativa por defeito e convém mantê-la assim. Cinco respostas erradas bloqueiam a ligação, e é o alojamento que a desbloqueia.
2. Carrega em **Digitalizar o documento** ou introduz os dados à mão. O telemóvel lê a fotografia e preenche os campos. A fotografia não é enviada.
3. Completa o que faltar: documento, nome próprio e apelidos, data de nascimento, sexo, nacionalidade, morada e um telefone ou e-mail. Para crianças, o grau de parentesco.
4. Com **Adicionar outro viajante** repete o processo para cada acompanhante.
5. Carrega em **Enviar check-in** e vê «Check-in recebido, obrigado!».

Enganou-se numa letra? Pode voltar a entrar e corrigir até a comunicação ser enviada. Se preferir que cada ligação funcione apenas uma vez — o que a própria aplicação recomenda —, altere-o em **Segurança da ligação**.

A página está disponível em oito idiomas. A ligação funciona até ao fim do dia seguinte ao check-out, e nunca menos de 48 horas.

::demo-cta{path="/guest-register"}
::

## Os estados e o que fazer em cada um

Em **Chegadas**, cada reserva tem um estado:

| Estado | O que significa | O que fazer |
|---|---|---|
| **Sem ligação** | Ninguém lhe enviou nada | Carregue em **Convidar** |
| **Convidado** | Há uma ligação e ninguém a abriu | Aguarde ou envie uma nova. Se indicar que a reserva não tem e-mail, envie por outra via |
| **Ligação aberta** | Abriu-a mas não enviou nada | Uma mensagem curta costuma resolver |
| **Check-in recebido** | Os dados já cá estão | Confirme-os com o documento à chegada |
| **A comunicar** | A comunicação está a caminho | Nada |
| **Comunicado à polícia** | O Ministério respondeu que a aceita | Nada |
| **Rejeitado** | O Ministério não a aceitou, ou não foi possível enviar | Leia o motivo, corrija e volte a comunicar |
| **Requer atenção** | A comunicação ficou por confirmar, ou falhou e o check-in tem de ser refeito | Comece por estes |

O separador **Ligações de check-in** conta outra história: a de cada ligação, não a de cada reserva. Os estados aí são **Não enviada**, **Enviada**, **Aberta**, **Check-in recebido**, **Comunicado à polícia**, **Expirada**, **Bloqueada** e **Revogada**. É o sítio a consultar quando um hóspede jura que não recebeu nada: vê quando seguiu e de que forma.

Se trabalha a partir da lista da manhã, **Listas do dia > Chegadas** (`/daily/arrivals`) tem uma coluna **Check-in online** com o mesmo em resumo: **Não enviado**, **Convidado**, **Recebido** ou **Comunicado**.

### Exemplo: uma sexta-feira com seis chegadas

O Hostal Ejemplo, um alojamento inventado com 12 quartos, tem seis chegadas na sexta-feira. Os convites seguiram sozinhos na terça-feira. Na sexta-feira às 10:00, a Marta, a rececionista, abre **Hoje** e vê isto:

- **Três em «Check-in recebido».** Já tem os dados de sete viajantes. Vai confirmar os documentos na receção.
- **Um em «Ligação aberta».** O Paul Martin abriu a ligação e não enviou nada. A Marta escreve-lhe: «Paul, vemos que abriu o check-in mas ainda não nos chegou. Posso ajudar com alguma coisa?»
- **Um em «Convidado».** Recebeu o lembrete na quinta-feira e ignorou-o. A Marta recolhe os dados quando o hóspede chegar, com **Registar na receção**.
- **Outro em «Convidado», com um aviso amarelo:** «A reserva não tem email do hóspede: envie a ligação por outra via.» Foi uma reserva por telefone: duas noites, 156,00 €. A Marta carrega em **Nova ligação para copiar** e envia-a.

De seis chegadas, a Marta só tem de ir atrás de duas. Os nomes são inventados. A fila de sexta-feira, nem tanto.

## Em Espanha: preparar a comunicação para o SES.Hospedajes

Assim que o check-in entra, carregue em **Rever e comunicar**. A aplicação verifica se os dados estão completos e mostra os viajantes. Por defeito, nada segue enquanto não carregar em **Comunicar à polícia**.

Em **Partes enviados** (`/guest-register/communications`) vê o que aconteceu a cada comunicação: **Em tratamento**, **Aceite**, **Rejeitado**, **Falhado**, **Incerto**, **A anular** ou **Anulado**. O estado a vigiar é **Incerto**: significa que a ligação caiu e ninguém sabe se a comunicação chegou. A aplicação não a reenvia sozinha. Verifique no site do Ministério antes de voltar a enviar.

Para corrigir uma comunicação já aceite tem primeiro de a **anular** e enviar outra.

::callout{type="warning" title="Comece em Teste"}
A ligação ao SES.Hospedajes é nova e **ainda não foi enviada nenhuma comunicação real com ela**. Use o ambiente de testes e, quando passar a produção, verifique as primeiras comunicações no site do Ministério. Entretanto, mantenha o seu método habitual.
::

Existe um modo chamado **Comunicar automaticamente quando o hóspede fizer o check-in**. Vem desativado por defeito e só envia quando o Little Hotelier marca a estadia com o check-in feito. O nosso conselho: não o ative antes de passar algumas semanas a confirmar à mão.

## Se já usa o Chekin

Pode ligar a sua conta em **Credenciais** (`/credentials`), no cartão do Chekin. O Hotelier Tools apenas lê: não altera nada lá. Em troca, cada reserva mostra se os hóspedes fizeram o check-in no Chekin e se o Chekin enviou a comunicação, sem abrir outro separador. Se algo não pôde ser lido, indica-o, em vez de assumir que está em falta.

## Quem pode ver os documentos

As listas mostram o estado, nunca o número de um documento. As fotografias não chegam ao seu hotel: são lidas no telemóvel do hóspede. Só saem dele se disponibilizar a caixa opcional para melhorar o leitor (desativada por defeito) e o hóspede a assinalar. Nesse caso recebe-as o Hotelier Tools, não o hotel. Os dados dos viajantes só podem ser abertos por quem tiver permissão para gerir o registo. Atribua essa permissão com cuidado; eis como funcionam as [funções e permissões da equipa](/blog/team-roles-permissions-little-hotelier).

Os dados são guardados durante 3 anos após o check-out, que é o prazo exigido pelas regras espanholas para o registo, e depois eliminados. Pode alterar o prazo em **Privacidade e avisos**.

## O que ainda não faz

- **Não comunica a reserva.** Em Espanha há duas comunicações: a dos viajantes e a da própria reserva, nas 24 horas após ser feita. Aqui está coberta apenas a primeira.
- **Não recolhe a assinatura do hóspede** no formulário.
- **Não envia para outros registos.** A Catalunha e o País Basco têm sistemas próprios.
- **Não dispensa olhar para o documento.** O hóspede escreve os dados e a receção confirma que lhe pertencem.
- **Não garante o cumprimento legal.** Prepara e envia dados. A responsabilidade pelo registo continua a ser sua.

Se o seu alojamento fica fora de Espanha, veja primeiro [o que exige cada país](/blog/guest-registration-rules-by-country).

## Resumo

- Ative em **Registo de hóspedes > Definições do registo**. Está em alfa e desativado por defeito.
- Uma ligação por reserva, enviada para o e-mail da reserva ou copiada. Uma nova anula a anterior.
- O hóspede preenche no telemóvel, para cada viajante. A fotografia do documento não é enviada.
- Em **Chegadas** vê a quem ainda falta fazer o check-in. Comece por «Requer atenção» e pelos avisos amarelos.
- Em Espanha, por defeito, nada é comunicado enquanto não carregar em **Comunicar à polícia**. Comece no ambiente de testes.
- Se já envia comunicações com o Little Hotelier ou o Chekin, fique-se por uma só via.

Pode começar a usar o Hotelier Tools **grátis, sem cartão**: [crie a sua conta](https://dashboard.hotelier.tools/register), ou veja primeiro a [demonstração aberta](https://demo.hotelier.tools), que não precisa de registo.

Guias relacionados: [páginas de autoatendimento para hóspedes](/blog/hotel-guest-self-service-pages), [listas diárias do Little Hotelier](/blog/little-hotelier-daily-lists) e [o registo de hóspedes no SES.Hospedajes](/blog/ses-hospedajes-little-hotelier).
