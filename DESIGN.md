# Design Brief

## Direction

Restus — AI-powered phishing detection platform with neon cybersecurity aesthetic. Dark, alert-ready interface built for security professionals.

## Tone

Bold maximalist tech. Confident, urgent, premium. Glow effects and elevated depth create visual aliveness without generic softness.

## Differentiation

Animated gradient text on hero. Neon glow borders on scan inputs with pulsing indicators. Risk progress bars with blue-purple gradient fills. Floating particles + gradient background layers. Enterprise but *alive*.

## Color Palette

| Token         | OKLCH            | Role                                 |
| ------------- | ---------------- | ------------------------------------ |
| background    | 0.06 0 0         | Deep dark base (#0a0a0f equivalent)  |
| foreground    | 0.92 0.01 280    | Light text, max contrast             |
| card          | 0.10 0.008 280   | Elevated surface, subtle depth       |
| primary       | 0.55 0.24 260    | Neon blue CTA, risk score bars      |
| accent        | 0.60 0.22 280    | Purple complement, secondary actions |
| destructive   | 0.58 0.24 22     | Red indicator for phishing threats   |
| border        | 0.20 0.015 270   | Subtle structural lines              |
| input         | 0.20 0.015 270   | Scanner text field backgrounds       |

## Typography

- Display: Space Grotesk — geometric, tech-forward, strong hierarchy on hero + headings
- Body: Plus Jakarta Sans — clean sans-serif for labels, descriptions, form text
- Mono: JetBrains Mono — technical indicators, threat details, code snippets
- Scale: hero `text-6xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl font-bold tracking-tight`, label `text-xs font-semibold uppercase tracking-wider`, body `text-sm md:text-base`

## Elevation & Depth

Cards elevated via subtle borders + blue-tinted glow shadows (no flat surfaces). Background layers: 0.06 L base, 0.10 L cards, 0.15 L interactive hover states. Glow blur creates depth without opacity masks.

## Structural Zones

| Zone    | Background        | Border                      | Notes                          |
| ------- | ----------------- | --------------------------- | ------------------------------ |
| Header  | card (0.10)       | 1px primary glow (0.5 α)    | Logo, nav, logout button       |
| Content | background (0.06) | —                           | Hero, dashboard, forms         |
| Footer  | card (0.10)       | top 1px primary glow (0.3 α) | Links, copyright, status       |
| Scanner | card (0.10)       | neon-border glow effect     | Input fields glow on focus     |

## Spacing & Rhythm

Compact-to-balanced density. Hero sections: `py-16 md:py-24` for vertical breathing. Content sections: `gap-6` between cards. Form inputs: `px-4 py-3` with `space-y-4` between fields. Micro-spacing uses `gap-2` for label+field groups.

## Component Patterns

- Buttons: `bg-primary text-primary-foreground font-semibold rounded-lg transition-smooth hover:shadow-glow-lg`
- Cards: `bg-card rounded-lg border border-border/50 glow-primary overflow-hidden`
- Badges: `inline-flex items-center gap-2 px-3 py-1 bg-muted rounded-full text-xs font-semibold`
- Inputs: `neon-border bg-input text-foreground placeholder:text-muted-foreground focus:glow-primary transition-smooth`

## Motion

- Entrance: fade-in + slide-up stagger (Framer Motion) over 0.4s on page load
- Hover: 0.2s smooth scale (1 → 1.02) + glow enhancement on buttons, cards
- Decorative: pulse-glow 2s infinite on risk badges, float 3s on background particles
- Chatbot: spring-based open/close, typing animation with cursor blink

## Constraints

- No raw hex or RGB colors — all OKLCH via CSS variables
- Glow effects sparing and technical (not playful) — max 2 simultaneous animations per component
- Glassomorphism avoided — solid cards with glow edges instead
- Text always meets AA+ on neon backgrounds via elevated lightness

## Signature Detail

Animated neon border glow on active inputs that pulses in sync with scan progress. Users see visual feedback that the system is alert and processing in real-time.

