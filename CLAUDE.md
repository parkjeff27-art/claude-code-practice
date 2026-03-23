# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Static personal portfolio website built with vanilla HTML, CSS, and JavaScript. No build tools or dependencies — open `index.html` directly in a browser.

## Structure

- `index.html` — Single-page layout with 4 sections: About Me, Research, Projects, Contact
- `style.css` — Dark-mode design using CSS custom properties (`:root` variables), responsive breakpoints at 768px and 480px
- `main.js` — Navbar scroll effects, mobile hamburger menu, scroll-based active link highlighting, IntersectionObserver fade-in animations, contact form stub

## Design Conventions

- Color palette and spacing are controlled via CSS custom properties in `:root`
- All interactive transitions use `var(--transition)` (0.3s ease)
- Mobile responsiveness via media queries (no CSS framework)
