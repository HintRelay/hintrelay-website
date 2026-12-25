---
title: Collect your first report
description: Connect a Web or React app to a HintRelay project and review issues with Codex.
---

The development preview supports Web, React and read-only access from Codex. Use test data while evaluating it. The mobile SDKs are still in development.

## Create a project

1. Choose **Create account** in the dashboard. Registration opens your empty **Personal** workspace. You can sign out and return at any time.
2. Choose **Create project** and enter your app’s name. Each project has its own inbox and public submission key.
3. Choose **Try widget**. Submit a title, a description and, optionally, the expected behavior. The issue number in the receipt should match the new inbox entry.

To keep team projects separate, open the workspace menu and choose **Create organization**. Enter a name, then create projects there whenever you’re ready. Existing personal projects stay in **Personal**. The preview supports one owner per organization.

## Connect a website

Choose **Integrate → Web** and paste the two lines into your page. The dashboard fills in the service URL and project key for you.

```html
<script type="module" src="https://YOUR_HOST/widget.js"></script>
<hintrelay-feedback project-key="pk_YOUR_PROJECT"></hintrelay-feedback>
```

The element creates a **Feedback** button. Add `label="Report a problem"` to change its text. Listen for the `submitted` event to read `event.detail.number`.

## Connect React

Choose **Integrate → React**. Download the preview from your trusted service and install the archive in your React app. Keep the archive alongside `package.json` for repeat installs.

```sh
curl -fsSLo hintrelay-react.tgz https://YOUR_HOST/hintrelay-react.tgz
npm install ./hintrelay-react.tgz
```

```tsx
import { Feedback } from "@hintrelay/react"

export function FeedbackButton() {
  return (
    <Feedback
      endpoint="https://YOUR_HOST"
      projectKey="pk_YOUR_PROJECT"
      onSubmitted={({ number }) => console.log("Saved issue", number)}
    />
  )
}
```

Use HTTPS or localhost. The public project key only identifies where submissions go. Keep read tokens and other credentials out of client code.

## Check the inbox

Submit a report from your app and refresh the matching project in HintRelay. Open the issue to compare what happened with what the reporter expected. Choose **Resolve** or **Reopen** to change its status.

If a report is missing, check the project key and service origin. A site with a content security policy must allow connections to the service and, for the Web snippet, its script. An unchanged retry from the same open widget reuses its request ID.

## Review with Codex

1. Select **Integrate → Codex** in the project inbox.
2. Run the displayed installation commands for the [HintRelay plugin](https://github.com/HintRelay/hintrelay-plugins) and MCP connection.
3. Generate a read token. Copy it once and save it in a password manager. Use the hidden terminal prompt from the dashboard to start Codex.
4. Ask Codex to “Review the latest open HintRelay issue.”

Each token reads one project for up to 30 days. Replacing or revoking a token invalidates it for every client using it. Codex cannot change issue status.

[Web and React source](https://github.com/HintRelay/hintrelay-sdk-js) · [Back to HintRelay](/)
