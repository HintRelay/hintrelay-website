---
title: Developer guide
description: Preview the planned HintRelay integration model for web, iOS and Android.
---

HintRelay is in development. Package releases and hosted feedback collection are not available yet.

## Choose a client

| Application | Planned integration |
| --- | --- |
| Browser or React | JavaScript packages with TypeScript declarations |
| iOS | Swift Package Manager with SwiftUI and UIKit |
| Android | Android library for Compose and Views |

## How a report reaches your team

A project represents your application. Each environment has its own public project key.
Use separate keys for test and production builds. Keep model credentials and privileged tokens on your server.

When a user reports a failed export, a follow-up question can clarify which dates they selected. Your team can link the conversation to an issue and send a private reply when the fix ships.

[Back to HintRelay](/)
