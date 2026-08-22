# shokk.github.io

Ernie Oporto's blog — AI, information security, and tech policy.

Built with Jekyll on the **INKLINE** theme: a blog port of the myPKA Cockpit's GL-003 v5
design system (Team Knowledge/Guidelines/GL-003-design-system.md). Same two rooms (ink/dark,
paper/light), same one accent (the marker), same four-font system, ported to plain CSS since
this is a static site with no JS build step.

## Local development

Requires Ruby >= 3.0 (system Ruby on macOS is often 2.6, which is too old — install a newer
Ruby via `brew install ruby` first, then put `/opt/homebrew/opt/ruby/bin` ahead of the system
Ruby on `PATH`).

```bash
bundle install
bundle exec jekyll serve
```

Visit http://127.0.0.1:4000.

## Structure

- `assets/css/inkline.css` — the theme: ink/paper tokens, type, layout, components
- `assets/js/theme.js` — Light/Dark/Auto toggle, persisted to localStorage
- `_includes/head.html` — pre-paint theme bootstrap (flash-free room switch) + fonts + SEO
- `_layouts/` — `default` (shell), `home` (post list), `post` (article)
- `_posts/` — writing lives here, `YYYY-MM-DD-title.md`

GitHub Pages builds this repo server-side with its own pinned Jekyll; the Gemfile here targets
a modern local Ruby for development and testing only, using the same officially-supported
plugins (jekyll-feed, jekyll-sitemap, jekyll-seo-tag) either way.
