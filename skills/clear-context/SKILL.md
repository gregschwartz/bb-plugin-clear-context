---
name: clear-context
description: The Clear Context plugin's header button, which clears a thread's context (like /clear). Use when asked what the Clear button does or why it is missing.
---

Clear Context adds one button to the open thread's header, right of auto-compact's Compact button. It calls `threads.clearContext` for that thread. It shows "Clear" with its icon, and the icon alone on compact (phone) viewports. Setting `icon` picks the icon: message-square-x (default), eraser, circle-x, wind, delete. Change it with `bb plugin config clear-context set icon <name>`. No commands.
