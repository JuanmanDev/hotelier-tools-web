---
title: "Set up Hotelier Tools in one afternoon: a step-by-step guide with screenshots for Little Hotelier hotels"
seoTitle: "Hotelier Tools Setup Guide: First Day Step by Step (2026)"
description: "Set up Hotelier Tools for Little Hotelier in one afternoon: connect your account, fill in property details, add your team, turn on checks and reminders."
date: 2026-11-26
category: tips
tags: [setup, onboarding, little hotelier, guide, checklist, team, automation, ai]
keywords: [hotelier tools setup, how to set up hotelier tools, little hotelier tools guide, hotelier tools onboarding, little hotelier add-on setup, hotel software setup guide, hotelier tools first day, hotel automation setup checklist]
feature: dashboard
demoPath: /
cover: /images/blog/demo/en/dashboard-overview.webp
coverAlt: "Hotelier Tools dashboard overview, the first screen after sign-in, with today's arrivals, open items and links to the main modules"
faq:
  - q: "How long does setup take?"
    a: "About an afternoon for a small hotel: connecting Little Hotelier, adding the team, turning on the checks and reminders you want, and setting up the AI sources. You can add API keys and AI tools later."
  - q: "Do I need to change anything in Little Hotelier?"
    a: "No. Hotelier Tools signs in with your own Little Hotelier login and reads and writes through the same Little Hotelier screens your staff already use. Keep your Little Hotelier login as it is."
  - q: "Are automated payment reminders switched on by default?"
    a: "No. A reminder rule stays off until you switch it on in the list of rules. Use Preview first to see what it would do today."
  - q: "Can my team use their own logins?"
    a: "Yes. Invite each person with their own login and give them a role, so the front desk, housekeeping and the owner see only what they need."
  - q: "Do I need an API key on day one?"
    a: "No. Create one only when a tool needs it, such as an AI assistant or an n8n workflow. Name it after that tool, so you can revoke it alone."
---

Hotelier Tools adds checks, reminders, invoicing, AI replies and reports on top of Little Hotelier. You do not need to move anything, and you can switch each part on when you are ready. This guide walks through the first afternoon, in the order that causes the fewest surprises. Each step says what to click, what you should see and what to leave off for now.

Have ready: your Little Hotelier login, a list of your team, your FAQ page address (if you have one) and your house rules.

## Step 1: sign in and check the overview

Sign in to Hotelier Tools with your own account. The first screen is the dashboard overview, with today's arrivals, open items and shortcuts to each module.

::screenshot{src="/images/blog/demo/en/dashboard-overview.webp" alt="Property dashboard in Hotelier Tools showing the hotel name, setup warnings for a missing website and reply-to address, two messaging channels that need attention, and tiles for Little Hotelier, Booking.com, AI knowledge and pricing" caption="The overview shows what is still missing. Work through its warnings before you switch anything on." path="/"}
::

**Check:** the property name and the status tiles match what you see in Little Hotelier. Read the warnings at the top: they list what the property still lacks.

## Step 2: connect Little Hotelier

Open **Credentials** (`/credentials`) and connect your Little Hotelier account. Hotelier Tools stores the login encrypted and uses it only for what the Little Hotelier web app allows.

**Check:** a reservation you know well appears with the same guest name, dates and room. If the connection fails with a login error, check the password on Little Hotelier first. Repeated failed logins can pause sign-in for a while, so do not keep retrying.

## Step 3: fill in your property details

The overview warns about gaps that stop guests getting answers. Open **Settings, Your property** and fill in:

- the website address (or your direct booking page)
- a phone number and a reply-to email address, so guest messages have a way to get an answer

The overview tells you when a detail is missing, so you can check it off there.

## Step 4: add your team with their own logins

Open **Settings, Team** and invite each person. Give each one a role that matches the job, such as front desk, housekeeping or owner.

::screenshot{src="/images/blog/demo/en/team-hotelier-tools-logins.webp" alt="Team page under Settings in Hotelier Tools with a notice that these logins are for Hotelier Tools only, a seat count, and the team list with each person's role and status" caption="One login per person. The notice explains that Little Hotelier still sees changes as made by the connected user, and removing someone here ends their access at once." path="/settings/team"}
::

**Check:** each person signs in with their own account. Shared logins make the audit trail useless, so avoid them.

Hotelier Tools logins are separate from Little Hotelier users. Your one Little Hotelier connection is what the property uses; team members never see its password. Roles and permissions are explained in [the team roles guide](/blog/team-roles-permissions-little-hotelier).

## Step 5: turn on the checks you need

Open **Automated checks** and turn on the checks that match your problems: missing rooms, missing ID documents, unpaid balances, and bookings that need a closer look at each stage of the stay. Start with two or three, so the first list is short enough to work through.

**Check:** open the issues list and clear the first few items. If a check flags something you know is fine, adjust it before you add more.

More detail is in [the automated checks guide](/blog/automated-checks-little-hotelier-reservations).

## Step 6: set up payment reminders, but keep them off for now

Open **Payment reminders**. A new rule is **off**: nothing is sent until you switch it on in the list of rules.

::screenshot{src="/images/blog/demo/en/payment-reminders-rule-editor.webp" alt="Payment reminders rule editor with the rule switched off, the minimum outstanding amount, channel selection and reminder timing settings" caption="Set the rule, then use Preview to see what it would send today. Switch it on only after you have read the preview." path="/payment-reminders"}
::

1. Set the minimum outstanding amount, so small rounding balances are ignored.
2. Choose the channels the rule applies to.
3. Set the reminder days.
4. Press **Preview** and read the list of guests it would contact.
5. Only then switch the rule on.

**Check:** the preview list contains only guests you actually want to contact. Cancelled bookings and no-shows are never included.

## Step 7: teach the AI your FAQ and house notes

Open **Inbox**, then the **FAQ & knowledge** tab. Add your public FAQ page by address, paste your house rules as plain text, and write the house notes. The AI answers from these sources and nothing else.

::screenshot{src="/images/blog/demo/en/guest-messaging-faq-knowledge.webp" alt="FAQ and knowledge screen with a saved FAQ source and the house notes text box" caption="Sources are what the AI may quote. Keep them short, factual and up to date." path="/messaging/faq"}
::

**Check:** ask yourself three questions a guest often asks and read the answers. Then ask one question you know is not in your sources. A good answer says it does not know. The full method is in [the FAQ and house notes guide](/blog/teach-hotel-ai-your-faq-and-house-notes).

## Step 8: connect your AI tools, only if you need them

If you want an AI assistant to read your data, create an API key and connect the tool. Open **Developer, API and MCP, API Keys**, name the key after the tool (for example `claude-desk`), copy it once and store it in your tool's settings, never in a shared file.

::screenshot{src="/images/blog/demo/en/api-keys.webp" alt="API keys page with the Generate a new key form and one active key with a Revoke button" caption="One key per tool. Revoke the key of any tool you stop using." path="/developer/api-keys"}
::

Give the first key read permissions only. Add write permissions only when you have an approval step. Setup for each tool is in [the MCP setup guide](/blog/little-hotelier-mcp-claude-code-cursor-vscode) and [the API authentication guide](/blog/hotel-api-authentication-api-keys).

## Step 9: write down what you set up

Keep a short note: which checks are on, which reminder rules are on and their days, who has which role, which keys exist and which tool each one is for. Review that note once a month. It is the fastest way to explain your setup to a new team member or an accountant.

## What to leave for later

- Invoicing automation, until you have checked one invoice by hand.
- Dynamic pricing, until you know which prices you want to protect.
- Guest check-in links and the police register, until staff agree on who sends them.
- Write-enabled AI tools, until you have used read-only tools for a few weeks.

## Summary

1. Sign in and check the overview.
2. Connect Little Hotelier and confirm one known reservation.
3. Fill in the property details the overview asks for.
4. Invite the team with their own logins and roles.
5. Turn on two or three checks and clear the first list.
6. Preview payment reminders, then switch them on.
7. Add your FAQ and house notes, then test them.
8. Create API keys only for tools you use.
9. Write down the setup and review it monthly.

Next: [teach your AI assistant your FAQ](/blog/teach-hotel-ai-your-faq-and-house-notes), or [what Hotelier Tools can do for you](/what-hotelier-tools-can-do).
