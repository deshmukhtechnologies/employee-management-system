# UI/UX specifications

## Foundation principles

- Responsive, accessible-first layouts; preserve keyboard focus and clear contrast.
- Use concise labels and plain-language status and error messages.
- Keep navigation and actions scoped to the signed-in user's server-authorized role.
- Avoid displaying sensitive employee data in shared or public views.

## Current screen

The public landing page identifies the company and project and displays a live API connection state: checking, connected, or unavailable with an error message. At narrow widths, content and footer stack vertically.

The public `/dashboard` route provides a responsive admin design preview with sample employee statistics, attendance analytics, department distribution, pending approvals, and module navigation. Its logo and employee data are illustrative and are not connected to employee APIs. The protected `/app` overview uses the signed-in user's name and role from the authentication context, and Employees navigation is limited to authorized roles.

The dashboard opens in dark mode by default. Its theme control switches between dark and light mode and remembers the selection in the browser.

## Deferred design work

Connect dashboard data to authorized APIs and obtain product approval for design tokens, accessibility targets, localization requirements, and role-specific workflows before presenting live workforce data. Protected route and role navigation primitives are scaffolding only, not a substitute for server authorization.
