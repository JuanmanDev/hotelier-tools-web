---
title: "Deixe o hóspede tratar disso: dados de faturação, check-in e lista de espera a partir do telemóvel"
seoTitle: "Portal do hóspede para pequenos hotéis: quatro páginas"
description: "O Little Hotelier dá-lhe a página de reservas. Estas quatro páginas adicionam lista de espera, dados de faturação, check-in online e portal do hóspede."
date: 2026-12-28
category: guests
tags: [autosserviço, portal do hóspede, check-in online, fatura, lista de espera, little hotelier]
keywords: [portal do hóspede hotel pequeno, autosserviço hóspedes hotel, página autosserviço hotel, formulário dados faturação hotel, check-in online alojamento local, lista de espera online hotel, portal do hóspede little hotelier]
feature: waitlist
demoPath: /waitlist/hotel-demo-sol
cover: /images/blog/demo/en/guest-invoice-links-invite.webp
coverAlt: "Definições das ligações para hóspedes no Hotelier Tools: o convite é enviado no dia do check-out às 11:00 por e-mail e, à direita, O que o hóspede vê mostra o formulário de dados de faturação do Hotel Demo Sol"
faq:
  - q: "O que é um portal do hóspede num hotel?"
    a: "Uma página do seu alojamento onde os hóspedes pedem eles próprios o que precisam. No Hotelier Tools oferece até quatro opções: a ligação para a fatura, a ligação para o check-in, a lista de espera e a sua página de reservas. Não mostra a reserva nem permite pagar ou cancelar."
  - q: "O Little Hotelier já não faz isto?"
    a: "O Little Hotelier dá-lhe a página de reservas e, no Guest Engagement, formulários de check-in próprios; confirme se o seu plano os inclui. Se já utiliza esse check-in, deixe o do Hotelier Tools desligado e ative apenas as páginas que lhe faltam."
  - q: "Os hóspedes precisam de instalar uma app ou criar conta?"
    a: "Não. São páginas web que abrem no telemóvel ou no computador. Nalgumas, o hóspede confirma quem é com o apelido ou a referência da reserva."
  - q: "Estas páginas vêm ligadas por defeito?"
    a: "Não, nenhuma delas. A lista de espera e o formulário de faturação estão em beta; o check-in online e o portal estão em alfa. Ativa cada uma em separado e pode ficar-se apenas por uma."
  - q: "Em que idiomas estão disponíveis?"
    a: "Espanhol, inglês, francês, alemão, italiano, português, indonésio e tailandês. O texto que escrever por si não é traduzido automaticamente."
  - q: "Posso colocar estas páginas dentro do meu site?"
    a: "Só a lista de espera pode ser incorporada noutro site, copiando um bloco de código. As outras abrem a partir de uma ligação, que pode colocar num botão, num e-mail ou num cartão."
---

Se utiliza o Little Hotelier, já tem a página onde os hóspedes reservam. O Hotelier Tools pode dar-lhes mais quatro, para que façam no telemóvel o que costuma cair na receção: dados de faturação, check-in, lista de espera e um portal que reúne tudo.

Funcionam sobre a sua conta do Little Hotelier e **vêm todas desligadas**. Pode ativar uma e deixar o resto para outro dia.

::callout{type="info" title="Ferramenta independente"}
O Hotelier Tools não está associado à SiteMinder nem ao Little Hotelier, nem tem o aval de qualquer deles. Liga-se com os dados de acesso do próprio hotel no Little Hotelier.
::

## O problema: perguntas a que só o hóspede sabe responder

Há dados que não tem, nem nunca terá até alguém lhos dizer: o número fiscal da empresa (em Espanha, o CIF), o número do passaporte, que datas lhe convêm. Pedi-los ao balcão cria fila. Pedi-los por e-mail significa três mensagens para trás e para a frente.

Hoje resolve-se com um pouco de tudo:

- Uma folha na receção para os dados da fatura, em letra de médico.
- Um e-mail modelo que alguém copia, cola e por vezes se esquece de enviar.
- Um caderno com quem perguntou por agosto.
- O formulário de check-in do Little Hotelier (Guest Engagement), se o seu plano o incluir e o tiver ativo.

Tudo isto funciona. O problema é que cada passo passa pelas suas mãos.

## As quatro páginas

| Página | Para que serve | Como chega lá o hóspede | Estado |
|---|---|---|---|
| **Formulário de faturação** | Introduz empresa, número fiscal ou de identificação (CIF ou DNI em Espanha) e morada | Uma ligação pessoal, enviada por e-mail ou copiada | Beta |
| **Check-in online** | Preenche os dados de cada viajante antes da chegada | Uma ligação pessoal, enviada por e-mail ou copiada | Alfa |
| **Lista de espera** | Pede para ser avisado se ficar um quarto livre | Um endereço público, ou dentro do seu site | Beta |
| **Portal do hóspede** | Junta as outras três e a sua página de reservas | Um endereço público e fixo | Alfa |

No menu do Hotelier Tools ficam juntas, em **Autoatendimento do hóspede**. Nenhuma precisa de inteligência artificial. E partilham aspeto, dados de contacto e idiomas: configura tudo uma única vez.

## Formulário de faturação: o número fiscal é escrito por quem o sabe

**Onde:** **Fatura à saída > Definições das ligações** (`/invoice-on-leave/links/settings`).

1. Ative **Ligações para hóspedes**.
2. Para uma reserva isolada, vá a **Links para hóspedes** (`/invoice-on-leave/links`), carregue em **Nova ligação** e escolha **Criar e enviar ao hóspede** ou **Criar e copiar ligação**.
3. Para deixar de o fazer à mão, ative **Enviar o convite automaticamente**, em **Convidar todos os hóspedes**. Por defeito, sai no dia do check-out às 11:00, por e-mail, uma vez por estadia.

O hóspede vê um formulário curto: empresa, documento de identificação, morada e idioma da fatura. Não pode alterar o e-mail nem o telefone.

O que acontece ao que ele escreve? Por defeito, se apenas **preencher campos vazios**, vai direto para o Little Hotelier. Se **alterar algo que já lá estava**, fica a aguardar a sua aprovação. Também pode escolher **Rever tudo**.

::callout{type="note" title="Dados guardados não são uma fatura emitida"}
O formulário recolhe os dados. Para a fatura sair sozinha no dia do check-out também precisa da tarefa **Fatura à saída**. E ninguém valida o número fiscal junto da autoridade tributária (a Hacienda em Espanha): se o hóspede se enganar num dígito, ficará errado.
::

O guia completo está em [faturas em nome de empresa](/blog/invoice-in-company-name).

## Check-in online: os dados chegam antes da mala

**Onde:** **Registo de hóspedes > Definições do registo** (`/guest-register/settings`), o interruptor **Check-in online**.

O hóspede recebe a ligação, confirma quem é, digitaliza o documento com a câmara ou escreve os dados, acrescenta quem viaja consigo e envia. A fotografia é lida no próprio telemóvel e não é carregada, salvo se oferecer uma caixa opcional para ajudar a melhorar o leitor e o hóspede a assinalar. No painel, tem uma lista de quem já o fez e de quem ainda falta.

Para hotéis em Espanha, esses dados servem para preparar o *parte de viajeros* (a comunicação de viajantes) para o SES.Hospedajes, o sistema do Ministério do Interior. Por defeito, nenhuma comunicação sai para lado nenhum até uma pessoa carregar no botão. Esta é a parte mais recente: arranca em ambiente de testes, porque ainda não foi enviada nenhuma comunicação real com ela.

Se já faz o check-in com o Little Hotelier ou com o Chekin, não precisa de outro. Dois formulários para o mesmo hóspede são um a mais. Mais em [check-in online com o Little Hotelier](/blog/online-check-in-links-little-hotelier).

## Lista de espera: para as datas que hoje estão esgotadas

**Onde:** **Fila de disponibilidade > Página pública** (`/availability-watch/public`).

1. Ative **Página aberta**.
2. Escolha **Qualquer estadia futura** ou **Só estadias dentro destas datas**. A segunda opção dá muito jeito para agosto ou para a Páscoa.
3. Guarde e carregue em **Copiar link**.

O Hotelier Tools precisa de conhecer a sua página de reservas do Little Hotelier: é daí que vêm o endereço da página e o preço que o hóspede verá. Se a página indicar que ainda não tem endereço, verifique os seus dados de acesso ao Little Hotelier em **Credenciais**.

O hóspede escolhe datas e deixa o e-mail. Se essas noites **já puderem ser reservadas**, a página não o adiciona: mostra o preço do seu site e um botão **Reservar agora**. Se as noites estiverem esgotadas, o hóspede confirma o e-mail e entra na lista.

Por defeito, a aplicação verifica a disponibilidade de 3 em 3 horas. Quando todas as noites pedidas estiverem livres, escreve uma vez ao hóspede com uma ligação para reservar. **Não bloqueia o quarto nem mantém ordem de fila**: avisa todos os que encaixam nessas datas e fica com ele quem reservar primeiro.

É a única das quatro que pode viver dentro do seu site: **Partilhar e incorporar** (`/availability-watch/embed`) dá-lhe a ligação e o código.

::screenshot{src="/images/blog/demo/en/availability-queue-embed.webp" alt="A página Partilhar e incorporar da lista de espera: campos opcionais para pré-preencher a ligação (noites, quartos, adultos, crianças, tipo de quarto, idioma e código promocional) e, por baixo, a ligação pública da demonstração com um botão Copiar link" caption="A ligação já pode levar preenchidas as datas do fim de semana prolongado que quer encher." path="/availability-watch/embed"}
::

::demo-cta{path="/waitlist/hotel-demo-sol"}
::

Mais detalhes em [a lista de espera para agosto, Páscoa e fins de semana prolongados](/blog/hotel-waitlist-august-easter-long-weekends).

## Portal do hóspede: um único endereço para tudo

**Onde:** **Portal do hóspede** (`/settings/guest-portal`).

As ligações de faturação e de check-in são pessoais: uma por reserva. Não as pode imprimir num cartão. É para isso que serve o portal, com um endereço fixo como `…/p/example-hotel`.

1. Escreva o **Endereço da página**: 3 a 40 letras, números e hífenes.
2. Em **O que a página oferece**, assinale o que pretende: **Quero a fatura**, **Check-in online**, **Entrar na lista de espera** e **Reservar diretamente**.
3. Ative **Página ligada**, guarde e carregue em **Copiar endereço**.

Um botão só aparece se essa funcionalidade já estiver ativa. Se não ligou o check-in, não aparece lá.

Para a fatura e o check-in, o hóspede escreve a **referência da reserva** e o **apelido**. Nunca o e-mail. Se os dados coincidirem, a ligação segue para o endereço que já consta na reserva. A página dá sempre a mesma resposta, quer a reserva exista ou não: «Veja o seu e-mail. Se encontrarmos essa reserva, enviamos o link para o endereço que nela está.» Assim ninguém a pode usar para descobrir quem está a dormir no seu hotel.

### O que o portal não faz

- **Não mostra a reserva**, nem deixa ninguém alterá-la, cancelá-la ou pagá-la.
- **Não envia uma segunda ligação.** Se essa estadia já recebeu uma, não sai outra e o hóspede vê a mesma mensagem de sempre. Na sua lista de **Pedidos** aparece como **Já enviado**, e enviar uma nova ligação fica ao seu critério. Isto acontece, por exemplo, a quem já recebeu o convite automático no dia do check-out.
- **Sem e-mail na reserva, não chega nada.** Também verá isso em **Pedidos**.
- **Não cria código QR.** Dá-lhe o endereço e pode gerar o código com qualquer gerador. Se alterar o endereço mais tarde, o código impresso deixa de funcionar.

## As suas cores e os seus dados nas quatro páginas

Uma página que não se parece nada com o seu hotel deixa as pessoas de pé atrás, e com razão. Em **Definições do site público** (`/settings/guest-profile`) decide uma só vez:

- **O aspeto.** Sete temas: Clássico, Nórdico, Costeiro, Histórico, Plaza, Meia-noite e **Como a minha página de reservas**, que copia as cores da sua página de reservas depois de importadas.
- **Os dados de contacto.** Nome, morada, telefone e e-mail, exatamente como o hóspede os verá.
- **Horários e mapa.**

Em **Pré-visualização do que os hóspedes veem** (`/settings/guest-profile/preview`) pode abrir o formulário de faturação, o check-in e a lista de espera com o seu tema, em formato de telemóvel e de computador. Veja antes de enviar a primeira ligação.

As páginas existem em oito idiomas. Tudo o que escrever por si, como uma mensagem de boas-vindas, não é traduzido automaticamente.

## O que pede e como a ligação fica protegida

Uma ligação pessoal é uma chave. Estas são as proteções e o que fica do seu lado:

| | Formulário de faturação | Check-in online |
|---|---|---|
| Pergunta quem é? | Sim nas ligações que funcionam mais do que uma vez; nas de uso único, se o ativar | Sim, por defeito |
| Respostas erradas | À quinta tentativa fica bloqueada | À quinta tentativa fica bloqueada |
| Podem funcionar duas ligações ao mesmo tempo para uma reserva? | Não: a nova cancela a anterior | Não: a nova cancela a anterior |

Peça apenas o que vai usar. Não precisa dos passaportes das crianças para emitir uma fatura. E verifique o aviso de privacidade mostrado em cada página: o seu alojamento é o responsável por esses dados. Há apenas uma exceção: o Hotelier Tools responde pelas fotografias da caixa opcional do leitor.

## Exemplo: uma sexta-feira com as quatro ativas

O Hotel Exemplo tem 14 quartos e uma pessoa na receção.

- **11:00.** A Nuria Prat acabou de sair: três noites, 267,00 €. Recebe o convite e escreve o nome da empresa e o respetivo CIF (número fiscal espanhol) a partir do táxi. Esses campos estavam vazios, por isso entram na reserva.
- **12:30.** O Tom Becker chega na segunda-feira e já fez o check-in online para o seu grupo de quatro pessoas. O **Registo de hóspedes** mostra **Check-in recebido**.
- **16:00.** Um casal quer vir na Páscoa e o hotel está cheio. Entram na lista de espera a partir do site do hotel. No sábado fica um quarto livre para todas essas noites e, na verificação seguinte, recebem o alerta com a ligação para reservar.
- **19:00.** O Iván Soto, que fica até domingo, vê o cartão com o endereço do portal no quarto. Quer deixar a fatura tratada. Escreve a referência da reserva e o apelido, e recebe a ligação no e-mail que consta na reserva.

A receção continua a ter trabalho: verificar os documentos do Tom e confirmar se o CIF da Nuria parece correto. O que já não faz é copiá-los à mão.

## Por qual começar

Uma de cada vez. Esta ordem costuma fazer sentido:

1. **Se fatura a empresas**, o formulário de faturação. É útil logo desde o primeiro check-out.
2. **Se enche na época alta**, a lista de espera. Carregue primeiro as tarifas e a disponibilidade dessas datas no Little Hotelier.
3. **Se tem fila à chegada**, o check-in online. Está em alfa: experimente primeiro em poucas reservas.
4. **O portal, por último.** Sem as outras ativas, pouco tem para oferecer.

Experimente cada página como se fosse o hóspede. Se não a perceber no telemóvel à primeira, ele também não vai perceber.

## Resumo

- O Little Hotelier dá-lhe a página de reservas. O Hotelier Tools acrescenta dados de faturação, check-in, lista de espera e um portal que os junta a todos.
- Vêm todas desligadas. A lista de espera e o formulário de faturação estão em beta; o check-in e o portal em alfa.
- O portal nunca pede e-mail nem diz se uma reserva existe. A ligação segue para o endereço de e-mail que consta na reserva.
- A lista de espera avisa os hóspedes; não reserva. O formulário guarda os dados; não emite a fatura.
- Se já utiliza o check-in do Little Hotelier ou o Chekin, não ative outro.

Pode começar a usar o Hotelier Tools **grátis, sem cartão**: [crie a sua conta](https://dashboard.hotelier.tools/register), ou veja primeiro a [demonstração aberta](https://demo.hotelier.tools), que não precisa de registo.
