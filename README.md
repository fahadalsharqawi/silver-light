# Silver light

A dark, grainy theme for Claude Code: a soft curve of silver light on charcoal.

It draws in the Claude desktop and mobile apps, and always uses dark mode. Terminals and code editors don't show themes. Permission prompts keep Claude's own look.

## Install

In the desktop app, click **+** next to the prompt box, then **Plugins**, then **Add marketplace**. Enter `fahadalsharqawi/silver-light`, then choose **Add plugin**.

At the prompt of a terminal session:

```
/plugin install silver-light --marketplace fahadalsharqawi/silver-light
```

From a shell:

```
claude plugin install silver-light --marketplace fahadalsharqawi/silver-light
```

While this repository is private, the computer you install from must already be signed in to GitHub with an account that can read it.

## Files

- `hooks/register.tsx`: the colors, and how the picture is shown behind the conversation
- `hooks/scene.ts`: the picture, drawn as shapes with film grain
- `hooks/make-colors.js`: turns a few colors into the app's whole palette
