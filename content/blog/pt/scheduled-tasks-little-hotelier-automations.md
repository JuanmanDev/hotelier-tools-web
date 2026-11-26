---
title: "Tarefas agendadas no Little Hotelier: quando corre cada automação, como alterá-la e porque às vezes não faz nada"
seoTitle: "Tarefas agendadas e automações no Little Hotelier (2026)"
description: "Veja quando corre cada automação do Little Hotelier, defina o horário cron, execute-a já, pause-a e leia o registo. Resolva o motivo habitual de não fazer nada."
date: 2026-11-25
category: operations
tags: [tarefas agendadas, automações, cron, little hotelier, registo, operações]
keywords: [little hotelier automação, tarefas agendadas hotel, cron software hotel, automação de hotel não corre, little hotelier relatórios agendados, tarefas em segundo plano software hotel, faturas automáticas agendamento hotel, registo de automações hotel]
feature: automations
demoPath: /automations
cover: /images/blog/demo/en/automated-checks-lifecycle.webp
coverAlt: "Ciclo de vida das verificações automáticas no Hotelier Tools: os momentos agendados de uma estadia, da reserva ao check-out, cada um com a sua tarefa"
faq:
  - q: "Porque é que uma automação não faz nada?"
    a: "O motivo mais comum é não existir nenhuma tarefa agendada para ela. A funcionalidade pode estar bem configurada e nunca correr, porque nada a chama num horário. Verifique primeiro a tarefa e depois a funcionalidade."
  - q: "Como defino o horário?"
    a: "Use uma expressão cron de cinco campos. Por exemplo, 0 1 * * * significa todas as noites à 01:00. Cada função tem um intervalo mínimo, e um horário mais curto do que isso é recusado em vez de ser alterado discretamente."
  - q: "Posso executar uma automação agora?"
    a: "Sim. Run now usa a tarefa tal como está configurada, com todos os seus efeitos. Pode emitir faturas, enviar emails a hóspedes ou escrever tarifas, por isso verifique primeiro a sua configuração e confirme que tem permissão para a executar."
  - q: "Posso pausar uma tarefa sem a eliminar?"
    a: "Sim. Pode pausar e retomar uma tarefa. O horário é mantido, por isso pode retomá-la à mesma hora."
  - q: "Onde posso ver o que correu?"
    a: "No registo de execuções. Cada execução fica registada, e uma falha chega ao seu email."
---

As automações são as tarefas que correm sem você: as verificações automáticas, as faturas no check-out, a atualização dos preços da concorrência e a consulta da caixa de entrada. Cada uma é uma tarefa agendada. Este guia explica onde vê-las, como definir ou alterar um horário, como executar uma à mão e porque uma automação às vezes parece não fazer nada.

## Porque uma automação parece não fazer nada

A maioria dos relatos de "a funcionalidade não faz nada" tem uma só causa: a funcionalidade está bem configurada, mas nenhuma tarefa agendada a executa. O Hotelier Tools verifica isto primeiro. Para cada função que pode correr num horário, a página de tarefas mostra se existe uma tarefa e quando corre. Veja aí antes de alterar quaisquer definições na funcionalidade.

Exemplos de funções agendadas incluem a vigilância de disponibilidade, as faturas no check-out, a consulta de mensagens e a recolha de preços da concorrência.

## Ver as tarefas

Cada funcionalidade cria a sua própria tarefa quando você a guarda. Por exemplo:

- **Verificações automáticas**: guardar e ativar um momento define o horário recomendado, como todas as noites às 23:30 para novas reservas.
- **Fatura no check-out**: a tarefa diária é criada para as 16:00, depois do check-out.
- **Check-out automático**: a tarefa diária é criada para as 15:05.

A página **Automations** (`/automations`) lista as tarefas, os seus horários, se estão em pausa e as últimas execuções.

## Definir ou alterar um horário

Um horário é uma expressão cron de cinco campos, lida como minuto, hora, dia do mês, mês e dia da semana. Por exemplo:

- `0 1 * * *` corre todas as noites à 01:00.
- `30 23 * * *` corre todas as noites às 23:30.

Cada função tem o seu próprio mínimo. Uma tarefa que inicia sessão no Little Hotelier não pode correr todos os minutos, por isso um horário mais curto do que o mínimo é recusado. Não é alterado discretamente, para que saiba sempre o que vai correr.

## Pausar e retomar

Pode pausar uma tarefa e retomá-la mais tarde. O horário mantém-se, por isso retomar não obriga a escolher de novo a hora.

Pause uma tarefa quando estiver a alterar uma definição de que ela depende, como as tarifas ou os dados das faturas. Retome-a quando a alteração estiver guardada e verificada.

## Run now

**Run now** inicia uma tarefa tal como está configurada, com todo o seu alcance. Tenha a certeza do que ela faz antes de o premir. Uma tarefa pode emitir faturas, enviar emails a hóspedes ou escrever tarifas no Little Hotelier. Executá-la exige a permissão dessa função, e o plano tem de incluir a respetiva funcionalidade.

Para um teste, veja primeiro o que a tarefa vai fazer na página da própria funcionalidade e depois execute-a numa reserva, ou num intervalo curto de datas, se a funcionalidade o permitir.

## Ler o registo

Cada execução fica registada no registo com o seu início, o seu resultado e qualquer erro. Quando uma execução falha, recebe um email, para que uma automação avariada não fique em silêncio durante uma semana.

Consulte o registo depois de alterar um horário e depois da primeira execução de uma nova funcionalidade. Se uma execução não aparece no registo, a tarefa não correu de todo, o que remete de novo para o horário.

## Boas práticas

- Verifique se existe uma tarefa antes de alterar o que quer que seja.
- Use o horário que a funcionalidade recomenda e só o altere quando souber porquê.
- Pause, não elimine, enquanto testa uma alteração.
- Leia o registo depois de cada alteração, não só quando algo falha.

## Resumo

- A maioria dos relatos de "não faz nada" é uma tarefa agendada em falta. Verifique primeiro a tarefa.
- Os horários são expressões cron de cinco campos, e cada função tem um intervalo mínimo.
- Pausar e retomar mantêm o horário. Run now usa a tarefa tal como está configurada, com todos os seus efeitos.
- O registo regista cada execução, e uma falha envia-lhe um email.
