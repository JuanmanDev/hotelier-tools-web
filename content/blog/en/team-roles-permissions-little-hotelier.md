---
title: "Team roles and permissions for Little Hotelier: who can invite, change prices and remove access"
seoTitle: "Little Hotelier Team Roles and Permissions (2026 Guide)"
description: "Give each Little Hotelier user the right access: invite staff by email, use built-in or custom roles, suspend or remove access at once and check the audit log."
date: 2026-11-25
category: operations
tags: [team, roles, permissions, little hotelier, staff access, audit log]
keywords: [little hotelier user roles, little hotelier permissions, hotel staff roles software, hotel user access control, little hotelier invite staff, remove hotel staff access, hotel audit log software, custom roles hotel software]
feature: dashboard
demoPath: /team
cover: /images/blog/demo/en/team-hotelier-tools-logins.webp
coverAlt: "Team page in Hotelier Tools listing the logins of the property with their roles and status"
faq:
  - q: "What is the difference between a role and a permission?"
    a: "A permission is one thing a person may do, such as viewing reservations or issuing invoices. A role is a named set of permissions. Built-in roles come with the app, and a custom role is one you make for your own staff."
  - q: "Can a staff member change their own role?"
    a: "No. The owner's role cannot be changed, and you cannot change your own. A person can only give a role they could give themselves, and never one that holds a permission they lack."
  - q: "How long does an invitation last?"
    a: "The emailed link is valid for 7 days. A resend gives a new link, valid 7 more days, and the old one stops working. You can resend three times, at least ten minutes apart. The person must sign in as the invited address to accept."
  - q: "What happens when I remove someone?"
    a: "Their access to the property stops at once, and their API keys and OAuth codes for that property are deleted in the same step."
  - q: "Where can I see who changed what?"
    a: "In the team activity log, newest first: invitations, joins, role changes, suspensions, removals, role edits and guest-link actions. It never shows a token, a password or a fiscal value."
---

Hotel software is only as safe as the people who use it. A front desk needs to check in guests, a manager needs to change prices, and an accountant needs invoices, but nobody needs everything. Little Hotelier lets you share the account, and Hotelier Tools adds roles, invitations and an activity log on top. This guide explains how to invite staff, choose the right role, suspend or remove access and read the audit trail.

## Roles and permissions

Every person on the team holds one role. A role is a set of permissions, and each permission covers one kind of action: viewing reservations, issuing an invoice, changing a price, managing the team.

- The **owner** is the account holder. The owner's role cannot be changed by anyone else.
- **Built-in roles** come with the app. They are saved for your property as a full copy, so a later change to the defaults does not quietly widen what your staff can do.
- **Custom roles** are for your own mix of duties, such as a night desk that checks in but cannot issue invoices. You can have up to 20 per property, and each name is unique.

Some permissions are blocked by your plan. Those are shown on the roles page, so you know what a plan upgrade would unlock.

::callout{type="note" title="Give only what the job needs"}
Start each person with the smallest role that does their job. It is easier to add a permission later than to explain why a former employee could still issue invoices.
::

## Invite someone

Invite the address with a role you are allowed to give. The invitation is an email, written in the invitee's language, and it carries the only copy of the link. The link is valid 7 days. To accept, the invitee needs that link and must be signed in with the invited address.

Each invitation takes a seat on your plan, and a property can send at most 20 invitations a day. An invitation that expired in the last 30 days stays on the list, so you can resend it. A resend creates a new link, and the previous one stops working.

## Change a role or suspend someone

Changing a role takes effect at once. Suspending a person keeps their record but stops their access; letting them back in takes a seat again, so check the seat count first.

Some changes are refused, and the message says why. You cannot change the owner or yourself, and you cannot give someone a role that holds a permission you lack. The same rule applies to editing a role: you cannot edit the role you hold.

## Remove someone

Removing a person takes their access away at once. The membership stays as a removed record, so the history is kept, but nothing of theirs still works. Their API keys and OAuth codes for this property are deleted in the same step.

That last point matters for integrations. A key created by a former employee for an assistant or a script stops working when the employee is removed, so the script breaks instead of quietly continuing with their access. Create a new key under a current team member, and update the script.

## Read the team activity log

The activity log lists the events that change who can do what, newest first:

- invitations sent and revoked,
- people joining,
- role changes and suspensions,
- removals,
- role edits,
- guest-link actions, such as a link that was revoked or extended.

The log never shows a token, a password or a fiscal value, so you can share it with an accountant or a manager without exposing secrets.

## Good practice

- Review the team once a quarter, and remove people who have left the same day.
- Give invoicing rights to one or two people, not everyone on the desk.
- Check the audit log after a big staff change to see what the leaving person did last.
- Keep the owner account for the business, not a personal login.

## Summary

- Roles are sets of permissions: built-in roles come with the app, and custom roles suit your own duties.
- Invitations are emails valid for 7 days, and the invitee must sign in as the invited address.
- Changes take effect at once, and the owner and your own role cannot be changed by you.
- Removing someone deletes their keys and codes for the property in the same step.
- The activity log shows every change to who can do what, without tokens or fiscal values.
