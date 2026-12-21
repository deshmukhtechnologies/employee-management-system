# UI/UX specifications

## Foundation principles

- Responsive, accessible-first layouts; preserve keyboard focus and clear contrast.
- Use concise labels and plain-language status and error messages.
- Keep navigation and actions scoped to the signed-in user's server-authorized role.
- Avoid displaying sensitive employee data in shared or public views.

## Current screen

The public landing page identifies the company and project and displays a live API connection state: checking, connected, or unavailable with an error message. At narrow widths, content and footer stack vertically.

## Deferred design work

Obtain approved design tokens, component library, accessibility target, localization requirements, role-specific navigation, and responsive wireframes before building business workflows. Protected route and role navigation primitives are scaffolding only, not a substitute for server authorization.
