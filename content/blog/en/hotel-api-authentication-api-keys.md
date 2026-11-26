---
title: "Hotelier Tools API authentication: create, store and rotate an API key (with curl, Node and Python)"
seoTitle: "Hotelier Tools API Authentication & API Keys (2026)"
description: "How to create an htk_ API key, send it as a Bearer token, store it safely, rotate it and handle 401 and 403 errors. Examples in curl, Node.js and Python."
date: 2026-11-26
category: api
tags: [api, authentication, api key, bearer token, little hotelier, security, developers]
keywords: [hotelier tools api key, little hotelier api key, hotel api authentication, bearer token hotel api, htk api key, little hotelier api authentication, hotel api security, rotate api key hotel]
feature: api-mcp
demoPath: /developer/api-keys
cover: /images/blog/demo/en/api-keys.webp
coverAlt: "API keys page in Hotelier Tools with the Generate a new key form, a name field, the Generate key button and one active key listed with a Revoke button"
faq:
  - q: "How do I get an API key for Hotelier Tools?"
    a: "Sign in, connect Little Hotelier on Credentials if you have not already, then open Developer, API & MCP, API Keys. Type a name, press Generate key and copy the key at once. It starts with htk_ and is shown only once."
  - q: "How many API keys can I have?"
    a: "Up to 10 per account. Give each tool its own key, such as n8n-prod or claude-code-laptop, so you can revoke one without breaking the others."
  - q: "What does a 401 response mean?"
    a: "The key is missing, mistyped, revoked or otherwise invalid. Only 401 means that. A 403 means the key works but your role lacks the permission the call needs."
  - q: "Can an API key access two properties?"
    a: "No. A key is bound to one property. Sending a key from another property returns 409 account_mismatch, and you do not send a property header."
  - q: "How do I rotate a key without downtime?"
    a: "Create the new key first, switch your scripts or workflows to it, run one successful call, then revoke the old key on the API Keys page. Revoking first stops every job that still uses it."
---

Every call to the Hotelier Tools REST API, and every MCP connection that uses a key, starts with the same thing: a Bearer token that starts with `htk_`. This guide covers how to create one, where to keep it, how to rotate it and what the authentication errors mean. The examples use curl, Node.js and Python so you can copy the one that matches your stack.

For the full list of endpoints, read the [REST API reference](/blog/hotelier-tools-openapi-rest-api-reference). For the first real read call, see [listing reservations with code](/blog/hotel-api-list-reservations-code).

## What the key can and cannot do

A key is tied to three things:

1. **One property.** You never send a property ID. A key from another property returns `409 account_mismatch`.
2. **One person.** The key acts as the user who created it, with that user's **current** role. If you later lower their role, the key loses those permissions too.
3. **Their permissions only.** A front-desk key cannot issue invoices if front desk may not. The spec marks each operation with the permission it needs, such as `reservations.view`, `reservations.edit` or `invoicing.issue`.

Two consequences matter in practice. If a team member leaves, their keys stop working at the next request. And a key is never more powerful than the login behind it.

## Step 1: create the key

1. Open **Developer, API & MCP, API Keys** (`/developer/api-keys`).
2. Name it after the place it will live, for example `n8n-production` or `cursor-laptop`.
3. Press **Generate key** and copy the value immediately. It is shown once.

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="API keys page in Hotelier Tools: the Generate a new key form with a name field, the Generate key button and one active key listed with a Revoke button" caption="One key per tool: when a tool is retired, you revoke only its key." path="/developer/api-keys"}
::

## Step 2: keep it out of your code

Never paste a key into a file that goes into Git. Store it as an environment variable and read it at runtime.

```bash [macOS / Linux]
echo 'export HT_API_KEY="htk_YOUR_KEY"' >> ~/.zshrc   # or ~/.bashrc, then open a new terminal
```

```powershell [Windows PowerShell]
setx HT_API_KEY "htk_YOUR_KEY"   # then open a new terminal
```

For a `.env` file used by a Node or Python project, add the file to `.gitignore` before you create it:

```bash [.env]
HT_API_KEY=htk_YOUR_KEY
```

## Step 3: send it as a Bearer token

The header is the same in every language: `Authorization: Bearer htk_...`. Here is a read-only call to the public health check first, which needs no key, and then an authenticated call to `GET /account/context`, which tells you who the key acts as.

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

Only `GET /health`, `GET /openapi.json` and `GET /methods` are public. Everything else needs the header.

## Reading authentication errors

| Status | What it means | What to do |
|---|---|---|
| 401 | Key missing, mistyped, revoked or invalid | Check the variable is set in the environment that runs the code, then compare the first characters. Create a new key if needed. |
| 403 | Key works, but your role lacks the permission (`permission_denied`, with `data.permission`) | Ask the owner to change your role, or use a key from someone with that permission. |
| 409 | `account_mismatch`: the key belongs to another property | Use the key created on the property you are calling. |
| 423 | Little Hotelier sign-in is paused after failed logins (`lh_frozen`) | Nothing was attempted. Fix the Little Hotelier login on Credentials before retrying. |

Always read `data.code` rather than the sentence, because the sentence may change between releases.

## Rotating a key safely

Rotate keys when someone leaves, when a key may have leaked or once a year as routine. The safe order is:

1. Generate a new key with a clear name, such as `n8n-production-2027`.
2. Update your environment variable, workflow credential or `.mcp.json` file to use it.
3. Make one harmless call, such as the `/account/context` request above, and check it returns 200.
4. Revoke the old key on the API Keys page.

Revoking first breaks every script still using the old value, and you will find out from a failed run.

## If a key leaks

1. Revoke it on `/developer/api-keys` straight away. Revocation takes effect on the next request.
2. Check the team audit log for calls you did not expect.
3. Create a replacement and update every place that used the old one.

Do not wait to confirm the leak before revoking. A revoked key costs you a few minutes of setup. A live key in a public repository can be used by anyone.

::callout{type="warning" title="Do not give a key to a public or shared AI app"}
A key lets whoever holds it act on your property with your permissions. Use one key per tool you trust, and keep write permissions off for any tool that only needs to read.
::

## Summary

- One `htk_` key per tool, bound to one property and to the person who created it.
- Keep it in an environment variable or a secret store, never in Git.
- Send it as `Authorization: Bearer`; 401 means the key itself is wrong, 403 means the role is.
- Rotate by creating first, switching second, revoking last.

Next: [list your reservations with code](/blog/hotel-api-list-reservations-code), or read [the rate limits and retry guide](/blog/hotel-api-rate-limits-retries-errors).
