---
title: "Funções e permissões da equipa no Little Hotelier: quem pode convidar, alterar preços e remover acessos"
seoTitle: "Funções e permissões da equipa no Little Hotelier (2026)"
description: "Dê a cada utilizador do Little Hotelier o acesso certo: convide por email, use funções predefinidas ou personalizadas, suspenda ou remova acessos."
date: 2026-11-25
category: operations
tags: [equipa, funções, permissões, little hotelier, acesso da equipa, registo de auditoria]
keywords: [little hotelier funções de utilizador, little hotelier permissões, funções da equipa software hotel, controlo de acessos hotel, little hotelier convidar equipa, remover acesso funcionário hotel, registo de auditoria software hotel, funções personalizadas software hotel]
feature: dashboard
demoPath: /team
cover: /images/blog/demo/en/team-hotelier-tools-logins.webp
coverAlt: "Página Team no Hotelier Tools com a lista dos logins da propriedade, as suas funções e o estado"
faq:
  - q: "Qual é a diferença entre uma função e uma permissão?"
    a: "Uma permissão é uma coisa que uma pessoa pode fazer, como ver reservas ou emitir faturas. Uma função é um conjunto nomeado de permissões. As funções predefinidas vêm com a aplicação, e uma função personalizada é uma que você cria para a sua própria equipa."
  - q: "Um membro da equipa pode alterar a sua própria função?"
    a: "Não. A função do proprietário não pode ser alterada, e você não pode alterar a sua. Uma pessoa só pode atribuir uma função que ela própria poderia ter, e nunca uma que inclua uma permissão que lhe falta."
  - q: "Quanto tempo dura um convite?"
    a: "O link enviado por email é válido durante 7 dias. Um reenvio gera um novo link, válido mais 7 dias, e o antigo deixa de funcionar. Pode reenviar três vezes, com pelo menos dez minutos de intervalo. A pessoa tem de iniciar sessão com o endereço convidado para aceitar."
  - q: "O que acontece quando removo alguém?"
    a: "O seu acesso à propriedade termina de imediato, e as suas chaves de API e códigos OAuth dessa propriedade são eliminados no mesmo passo."
  - q: "Onde posso ver quem alterou o quê?"
    a: "No registo de atividade da equipa, do mais recente para o mais antigo: convites, adesões, alterações de função, suspensões, remoções, edições de funções e ações sobre links de hóspedes. Nunca mostra um token, uma palavra-passe nem um valor fiscal."
---

O software de um hotel só é tão seguro como as pessoas que o usam. A receção precisa de fazer check-in dos hóspedes, o gestor precisa de alterar preços e o contabilista precisa das faturas, mas ninguém precisa de tudo. O Little Hotelier permite partilhar a conta, e o Hotelier Tools acrescenta por cima funções, convites e um registo de atividade. Este guia explica como convidar a equipa, escolher a função certa, suspender ou remover acessos e ler o registo de auditoria.

## Funções e permissões

Cada pessoa da equipa tem uma função. Uma função é um conjunto de permissões, e cada permissão abrange um tipo de ação: ver reservas, emitir uma fatura, alterar um preço, gerir a equipa.

- O **proprietário** é o titular da conta. A função do proprietário não pode ser alterada por mais ninguém.
- As **funções predefinidas** vêm com a aplicação. São guardadas para a sua propriedade como uma cópia completa, por isso uma alteração posterior aos valores por defeito não alarga discretamente o que a sua equipa pode fazer.
- As **funções personalizadas** servem para a sua própria combinação de tarefas, como uma receção noturna que faz check-in mas não pode emitir faturas. Pode ter até 20 por propriedade, e cada nome é único.

Algumas permissões estão bloqueadas pelo seu plano. Essas aparecem na página de funções, para saber o que uma mudança de plano desbloquearia.

::callout{type="note" title="Dê só o que o trabalho exige"}
Comece cada pessoa com a menor função que faça o seu trabalho. É mais fácil acrescentar uma permissão mais tarde do que explicar porque um antigo colaborador ainda podia emitir faturas.
::

## Convidar alguém

Convide o endereço com uma função que lhe seja permitido atribuir. O convite é um email, escrito no idioma do convidado, e leva a única cópia do link. O link é válido durante 7 dias. Para aceitar, o convidado precisa desse link e de ter sessão iniciada com o endereço convidado.

Cada convite ocupa um lugar no seu plano, e uma propriedade pode enviar no máximo 20 convites por dia. Um convite que expirou nos últimos 30 dias continua na lista, para que possa reenviá-lo. Um reenvio cria um novo link, e o anterior deixa de funcionar.

## Alterar uma função ou suspender alguém

Alterar uma função tem efeito de imediato. Suspender uma pessoa mantém o seu registo mas termina o seu acesso; voltar a deixá-la entrar ocupa de novo um lugar, por isso verifique primeiro o número de lugares.

Algumas alterações são recusadas, e a mensagem diz porquê. Não pode alterar o proprietário nem a si próprio, e não pode dar a alguém uma função que inclua uma permissão que lhe falta. A mesma regra aplica-se à edição de uma função: não pode editar a função que tem.

## Remover alguém

Remover uma pessoa retira-lhe o acesso de imediato. A adesão fica como um registo removido, para que o histórico se mantenha, mas nada do que era dessa pessoa continua a funcionar. As suas chaves de API e códigos OAuth desta propriedade são eliminados no mesmo passo.

Este último ponto é importante para as integrações. Uma chave criada por um antigo colaborador para um assistente ou um script deixa de funcionar quando o colaborador é removido, por isso o script falha em vez de continuar discretamente com o acesso dessa pessoa. Crie uma nova chave sob um membro atual da equipa e atualize o script.

## Ler o registo de atividade da equipa

O registo de atividade lista os eventos que mudam quem pode fazer o quê, do mais recente para o mais antigo:

- convites enviados e revogados,
- pessoas que aderem,
- alterações de função e suspensões,
- remoções,
- edições de funções,
- ações sobre links de hóspedes, como um link que foi revogado ou prolongado.

O registo nunca mostra um token, uma palavra-passe nem um valor fiscal, por isso pode partilhá-lo com um contabilista ou um gestor sem expor segredos.

## Boas práticas

- Reveja a equipa uma vez por trimestre e remova no mesmo dia as pessoas que saíram.
- Dê direitos de faturação a uma ou duas pessoas, não a todos na receção.
- Consulte o registo de auditoria depois de uma grande mudança de pessoal para ver o que a pessoa que sai fez por último.
- Mantenha a conta de proprietário para o negócio, não para um login pessoal.

## Resumo

- As funções são conjuntos de permissões: as predefinidas vêm com a aplicação, e as personalizadas servem as suas próprias tarefas.
- Os convites são emails válidos durante 7 dias, e o convidado tem de iniciar sessão com o endereço convidado.
- As alterações têm efeito de imediato, e você não pode alterar o proprietário nem a sua própria função.
- Remover alguém elimina as suas chaves e códigos da propriedade no mesmo passo.
- O registo de atividade mostra cada alteração a quem pode fazer o quê, sem tokens nem valores fiscais.
