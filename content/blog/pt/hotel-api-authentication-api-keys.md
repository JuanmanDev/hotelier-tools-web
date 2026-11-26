---
title: "Autenticação da API da Hotelier Tools: criar, guardar e rodar uma chave de API (com curl, Node e Python)"
seoTitle: "Autenticação e chaves de API da Hotelier Tools (2026)"
description: "Como criar uma chave de API htk_, enviá-la como token Bearer, guardá-la com segurança, rodá-la e tratar os erros 401 e 403. Exemplos em curl, Node.js e Python."
date: 2026-11-26
category: api
tags: [api, autenticação, chave de api, token bearer, little hotelier, segurança, programadores]
keywords: [chave api hotelier tools, chave api little hotelier, autenticação api hotel, token bearer api hotel, chave api htk, autenticação api little hotelier, segurança api hotel, rodar chave api hotel]
feature: api-mcp
demoPath: /developer/api-keys
cover: /images/blog/demo/en/api-keys.webp
coverAlt: "Página de chaves de API na Hotelier Tools com o formulário Generate a new key, um campo de nome, o botão Generate key e uma chave ativa listada com um botão Revoke"
faq:
  - q: "Como obtenho uma chave de API para a Hotelier Tools?"
    a: "Inicie sessão, ligue o Little Hotelier em Credentials se ainda não o fez e abra Developer, API & MCP, API Keys. Escreva um nome, carregue em Generate key e copie a chave de imediato. Começa por htk_ e só é mostrada uma vez."
  - q: "Quantas chaves de API posso ter?"
    a: "Até 10 por conta. Dê a cada ferramenta a sua própria chave, como n8n-prod ou claude-code-laptop, para poder revogar uma sem afetar as outras."
  - q: "O que significa uma resposta 401?"
    a: "A chave está em falta, foi escrita mal, foi revogada ou é inválida por outro motivo. Só o 401 significa isto. Um 403 significa que a chave funciona, mas o seu perfil não tem a permissão que a chamada exige."
  - q: "Uma chave de API pode aceder a duas propriedades?"
    a: "Não. Uma chave está associada a uma propriedade. Enviar uma chave de outra propriedade devolve 409 account_mismatch, e não se envia um cabeçalho de propriedade."
  - q: "Como roda uma chave sem interrupções?"
    a: "Crie primeiro a nova chave, passe os seus scripts ou fluxos para ela, faça uma chamada com sucesso e só depois revogue a chave antiga na página de chaves de API. Se revogar primeiro, para todas as tarefas que ainda a usam."
---

Cada chamada à REST API da Hotelier Tools, e cada ligação MCP que usa uma chave, começa pela mesma coisa: um token Bearer que começa por `htk_`. Este guia explica como criar um, onde o guardar, como o rodar e o que significam os erros de autenticação. Os exemplos usam curl, Node.js e Python para que possa copiar o que corresponde à sua stack.

Para a lista completa de endpoints, leia a [referência da REST API](/blog/hotelier-tools-openapi-rest-api-reference). Para a primeira chamada de leitura a sério, veja [listar reservas com código](/blog/hotel-api-list-reservations-code).

## O que a chave pode e não pode fazer

Uma chave está ligada a três coisas:

1. **Uma propriedade.** Nunca envia um ID de propriedade. Uma chave de outra propriedade devolve `409 account_mismatch`.
2. **Uma pessoa.** A chave age como o utilizador que a criou, com o perfil **atual** dessa pessoa. Se mais tarde baixar o perfil, a chave também perde essas permissões.
3. **Apenas as permissões dessa pessoa.** Uma chave da receção não pode emitir faturas se a receção não o puder fazer. A especificação marca cada operação com a permissão de que precisa, como `reservations.view`, `reservations.edit` ou `invoicing.issue`.

Duas consequências importam na prática. Se um membro da equipa sair, as suas chaves deixam de funcionar no pedido seguinte. E uma chave nunca é mais poderosa do que o acesso que está por trás dela.

## Passo 1: criar a chave

1. Abra **Developer, API & MCP, API Keys** (`/developer/api-keys`).
2. Dê-lhe o nome do sítio onde vai viver, por exemplo `n8n-production` ou `cursor-laptop`.
3. Carregue em **Generate key** e copie o valor de imediato. É mostrado uma única vez.

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="Página de chaves de API na Hotelier Tools: o formulário Generate a new key com um campo de nome, o botão Generate key e uma chave ativa listada com um botão Revoke" caption="Uma chave por ferramenta: quando uma ferramenta é abandonada, revoga apenas a sua chave." path="/developer/api-keys"}
::

## Passo 2: manter a chave fora do código

Nunca cole uma chave num ficheiro que vá para o Git. Guarde-a como variável de ambiente e leia-a em tempo de execução.

```bash [macOS / Linux]
echo 'export HT_API_KEY="htk_YOUR_KEY"' >> ~/.zshrc   # or ~/.bashrc, then open a new terminal
```

```powershell [Windows PowerShell]
setx HT_API_KEY "htk_YOUR_KEY"   # then open a new terminal
```

Para um ficheiro `.env` usado num projeto Node ou Python, adicione o ficheiro ao `.gitignore` antes de o criar:

```bash [.env]
HT_API_KEY=htk_YOUR_KEY
```

## Passo 3: enviá-la como token Bearer

O cabeçalho é o mesmo em todas as linguagens: `Authorization: Bearer htk_...`. Aqui fica primeiro uma chamada só de leitura à verificação de estado pública, que não precisa de chave, e depois uma chamada autenticada a `GET /account/context`, que lhe diz como quem a chave age.

```bash [curl]
# Public: no key needed
curl -s https://dashboard.hotelier.tools/api/v1/health

# Authenticated: who does this key act as?
curl -s https://dashboard.hotelier.tools/api/v1/account/context \
  -H "Authorization: Bearer $HT_API_KEY"
```

```js [Node.js 22+]
const res = await fetch("https://dashboard.hotelier.tools/api/v1/account/context", {
  headers: { Authorization: `Bearer ${process.env.HT_API_KEY}` }
});
const body = await res.json();
if (!res.ok) {
  console.error(res.status, body.data?.code ?? "", body.statusMessage);
  process.exit(1);
}
console.log(JSON.stringify(body, null, 2));
```

```python [Python 3.11+]
import os, json, urllib.request, urllib.error

req = urllib.request.Request(
    "https://dashboard.hotelier.tools/api/v1/account/context",
    headers={"Authorization": f"Bearer {os.environ['HT_API_KEY']}"},
)
try:
    with urllib.request.urlopen(req, timeout=15) as r:
        print(json.dumps(json.load(r), indent=2))
except urllib.error.HTTPError as e:
    print(e.code, e.read().decode())
```

Só `GET /health`, `GET /openapi.json` e `GET /methods` são públicos. Tudo o resto precisa do cabeçalho.

## Ler os erros de autenticação

| Estado | O que significa | O que fazer |
|---|---|---|
| 401 | Chave em falta, mal escrita, revogada ou inválida | Verifique se a variável está definida no ambiente que executa o código e compare os primeiros caracteres. Crie uma chave nova se necessário. |
| 403 | A chave funciona, mas o seu perfil não tem a permissão (`permission_denied`, com `data.permission`) | Peça ao proprietário que altere o seu perfil, ou use uma chave de alguém com essa permissão. |
| 409 | `account_mismatch`: a chave pertence a outra propriedade | Use a chave criada na propriedade que está a chamar. |
| 423 | O início de sessão no Little Hotelier está em pausa após falhas de login (`lh_frozen`) | Não foi tentado nada. Corrija o login do Little Hotelier em Credentials antes de tentar de novo. |

Leia sempre `data.code` em vez da frase, porque a frase pode mudar entre versões.

## Rodar uma chave em segurança

Rode as chaves quando alguém sair, quando uma chave possa ter sido exposta ou uma vez por ano, por rotina. A ordem segura é:

1. Gere uma chave nova com um nome claro, como `n8n-production-2027`.
2. Atualize a sua variável de ambiente, a credencial do fluxo ou o ficheiro `.mcp.json` para a usar.
3. Faça uma chamada inofensiva, como o pedido `/account/context` acima, e confirme que devolve 200.
4. Revogue a chave antiga na página de chaves de API.

Se revogar primeiro, quebra todos os scripts que ainda usam o valor antigo, e só o descobre por uma execução falhada.

## Se uma chave for exposta

1. Revogue-a de imediato em `/developer/api-keys`. A revogação tem efeito no pedido seguinte.
2. Verifique o registo de auditoria da equipa à procura de chamadas que não esperava.
3. Crie uma substituta e atualize todos os sítios que usavam a antiga.

Não espere para confirmar a fuga antes de revogar. Uma chave revogada custa-lhe alguns minutos de configuração. Uma chave ativa num repositório público pode ser usada por qualquer pessoa.

::callout{type="warning" title="Não dê uma chave a uma aplicação de IA pública ou partilhada"}
Uma chave permite a quem a detém agir na sua propriedade com as suas permissões. Use uma chave por ferramenta em que confie e mantenha as permissões de escrita desligadas em qualquer ferramenta que só precise de ler.
::

## Resumo

- Uma chave `htk_` por ferramenta, ligada a uma propriedade e à pessoa que a criou.
- Guarde-a numa variável de ambiente ou num cofre de segredos, nunca no Git.
- Envie-a como `Authorization: Bearer`; 401 significa que a própria chave está errada, 403 que o perfil é que está.
- Rode assim: criar primeiro, trocar depois, revogar no fim.

A seguir: [liste as suas reservas com código](/blog/hotel-api-list-reservations-code), ou leia [o guia de limites e novas tentativas](/blog/hotel-api-rate-limits-retries-errors).
