<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div>
    <!-- ─── HERO : TABLEAU NOIR ──────────────────────────────────────────── -->
    <section class="hero-section">

      <!-- Chalkboard texture base -->
      <div class="chalk-board" aria-hidden="true"></div>

      <!-- Ruled lines (cahier) -->
      <div class="chalk-lines" aria-hidden="true"></div>

      <!-- All math decorations as one big SVG canvas -->
      <svg class="chalk-svg" viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice"
           xmlns="http://www.w3.org/2000/svg" aria-hidden="true">

        <!-- ── Graph axis top-right ───────────────────────────── -->
        <g opacity="0.18" stroke="white" stroke-linecap="round">
          <line x1="860" y1="420" x2="1340" y2="420" stroke-width="1.5"/>
          <polygon points="1340,416 1350,420 1340,424" fill="white"/>
          <line x1="1060" y1="180" x2="1060" y2="450" stroke-width="1.5"/>
          <polygon points="1056,180 1060,168 1064,180" fill="white"/>
          <path d="M 870,420 C 900,370 930,320 960,420 S 1020,520 1060,420 S 1130,320 1160,420 S 1220,520 1260,420 S 1310,360 1340,420"
                stroke-width="2" fill="none" stroke="white" opacity="0.9"/>
          <text x="1355" y="425" font-size="14" fill="white" font-family="Georgia, serif" opacity="0.8">x</text>
          <text x="1068" y="165" font-size="14" fill="white" font-family="Georgia, serif" opacity="0.8">y</text>
          <line x1="960" y1="415" x2="960" y2="425" stroke-width="1.2"/>
          <line x1="1160" y1="415" x2="1160" y2="425" stroke-width="1.2"/>
          <line x1="1055" y1="300" x2="1065" y2="300" stroke-width="1.2"/>
          <text x="954" y="440" font-size="11" fill="white" font-family="Georgia, serif" opacity="0.6">π</text>
          <text x="1152" y="440" font-size="11" fill="white" font-family="Georgia, serif" opacity="0.6">2π</text>
        </g>

        <!-- ── Matrix top-left ────────────────────────────────── -->
        <g opacity="0.15" fill="white" font-family="Georgia, serif" font-size="16">
          <text x="60" y="100">⎡ a  b  c ⎤</text>
          <text x="60" y="124">⎢ d  e  f ⎥</text>
          <text x="60" y="148">⎣ g  h  i ⎦</text>
          <text x="60" y="182" font-size="12" opacity="0.75">det(A) = aei + bfg + cdh − ceg − bdi − afh</text>
        </g>

        <!-- ── Euler identity — large, centre-high ────────────── -->
        <text x="720" y="95" text-anchor="middle"
              font-size="42" fill="white" font-family="Georgia, serif"
              opacity="0.12" letter-spacing="3">
          e^(iπ) + 1 = 0
        </text>

        <!-- ── Integral bottom-left ───────────────────────────── -->
        <g opacity="0.17" fill="white" font-family="Georgia, serif">
          <text x="50" y="585" font-size="56" opacity="0.9">∫</text>
          <text x="78" y="558" font-size="13">b</text>
          <text x="74" y="595" font-size="13">a</text>
          <text x="98" y="578" font-size="20">f(x) dx = F(b) − F(a)</text>
          <line x1="50" y1="602" x2="348" y2="602" stroke="white" stroke-width="0.8" opacity="0.25"/>
          <text x="50" y="626" font-size="13" opacity="0.65">Théorème fondamental de l'analyse</text>
        </g>

        <!-- ── Pythagorean theorem bottom-right ───────────────── -->
        <g opacity="0.15" fill="white" font-family="Georgia, serif">
          <polygon points="1100,700 1240,700 1100,580"
                   stroke="white" stroke-width="1.4" fill="none" opacity="0.85"/>
          <polyline points="1100,685 1115,685 1115,700" stroke="white" stroke-width="1.2" fill="none"/>
          <text x="1164" y="722" font-size="15" text-anchor="middle">a</text>
          <text x="1085" y="645" font-size="15" text-anchor="middle">b</text>
          <text x="1188" y="632" font-size="15" text-anchor="middle">c</text>
          <text x="1272" y="660" font-size="22">a² + b² = c²</text>
        </g>

        <!-- ── Taylor series right-mid ────────────────────────── -->
        <g opacity="0.13" fill="white" font-family="Georgia, serif" font-size="14">
          <text x="1055" y="530">f(x) = f(a) + f'(a)(x−a)</text>
          <text x="1105" y="554">+ f''(a)(x−a)²/2! + ···</text>
          <text x="1055" y="578" font-size="11" opacity="0.65">Développement de Taylor</text>
        </g>

        <!-- ── Compass circle mid-left ────────────────────────── -->
        <g opacity="0.13" stroke="white" fill="none" stroke-linecap="round">
          <circle cx="265" cy="345" r="92" stroke-width="1.2"/>
          <circle cx="265" cy="345" r="4" fill="white" opacity="0.6"/>
          <line x1="265" y1="345" x2="315" y2="262" stroke-width="1.5"/>
          <line x1="265" y1="345" x2="357" y2="345" stroke-width="1"/>
          <path d="M 300,345 A 35,35 0 0 0 279,313" stroke-width="1.2"/>
          <text x="296" y="335" font-size="13" fill="white" font-family="Georgia, serif" opacity="0.7">θ</text>
        </g>

        <!-- ── Sigma notation upper-right ─────────────────────── -->
        <g opacity="0.14" fill="white" font-family="Georgia, serif">
          <text x="1285" y="78" font-size="13" text-anchor="middle">∞</text>
          <text x="1270" y="112" font-size="50">Σ</text>
          <text x="1278" y="148" font-size="13" text-anchor="middle">n=0</text>
          <text x="1323" y="120" font-size="20">xⁿ/n! = eˣ</text>
        </g>

        <!-- ── Chalk dust specks ───────────────────────────────── -->
        <g fill="white" opacity="0.07">
          <circle cx="400" cy="200" r="2.2"/><circle cx="418" cy="212" r="1.4"/>
          <circle cx="750" cy="650" r="2.5"/><circle cx="766" cy="642" r="1.6"/>
          <circle cx="900" cy="148" r="1.8"/><circle cx="916" cy="162" r="1.2"/>
          <circle cx="200" cy="450" r="2"/><circle cx="213" cy="462" r="1.5"/>
          <circle cx="580" cy="720" r="1.8"/><circle cx="594" cy="711" r="1"/>
        </g>

      </svg>

      <!-- Dark vignette for readability -->
      <div class="chalk-vignette" aria-hidden="true"></div>

      <!-- ── CONTENT ─────────────────────────────────────────── -->
      <div class="hero-content container-custom">
        <div class="hero-inner">

          <!-- Badge -->
          <div class="hero-badge">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
            Université d'Antananarivo &nbsp;·&nbsp; Fondée en 2012
          </div>

          <!-- Title -->
          <h1 class="hero-title">
            <span class="hero-title-main">AEMIA</span>
            <span class="hero-title-rule"></span>
            <span class="hero-title-sub">
              Association des Étudiants en<br>
              Mathématiques &amp; Informatique d'Antananarivo
            </span>
          </h1>

          <!-- Description -->
          <p class="hero-description">
            Nous regroupons environ <strong>700 étudiants</strong> de la Mention Mathématiques
            et Informatique au sein d'une communauté inclusive, dynamique et engagée.
          </p>

          <!-- CTA -->
          <div class="hero-cta">
            <button class="hero-btn-primary">
              Rejoindre AEMIA
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </button>
            <button class="hero-btn-secondary">
              En savoir plus
            </button>
          </div>

          <!-- Scroll indicator -->
          <div class="hero-scroll" aria-hidden="true">
            <div class="hero-scroll-chevron"></div>
            <div class="hero-scroll-chevron"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- ─── STATS & MISSIONS ─────────────────────────────────────────────── -->
    <div class="section">
    <div class="container-custom">

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
        <div class="card text-center">
          <div class="text-4xl font-bold text-primary-600 mb-2">700+</div>
          <p class="text-muted-foreground">Étudiants membres</p>
        </div>
        <div class="card text-center">
          <div class="text-4xl font-bold text-primary-600 mb-2">2012</div>
          <p class="text-muted-foreground">Année de fondation</p>
        </div>
        <div class="card text-center">
          <div class="text-4xl font-bold text-primary-600 mb-2">1</div>
          <p class="text-muted-foreground">Université partenaire</p>
        </div>
      </div>

      <div class="mt-16">
        <h2 class="heading-2 text-center mb-12">Nos Missions</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="card">
            <h3 class="heading-3 mb-3">🤝 Regrouper</h3>
            <p class="text-muted-foreground">
              Les étudiants de la Mention dans une seule organisation qui les représente sans discrimination.
            </p>
          </div>
          <div class="card">
            <h3 class="heading-3 mb-3">💡 Assurer</h3>
            <p class="text-muted-foreground">
              Le bien-être physique, moral, intellectuel, social, économique et académique de ses membres.
            </p>
          </div>
          <div class="card">
            <h3 class="heading-3 mb-3">🎯 Organiser</h3>
            <p class="text-muted-foreground">
              Des activités diverses susceptibles de favoriser l'esprit de groupe.
            </p>
          </div>
        </div>
      </div>
    </div>
    </div>

    <!-- ─── ACCÈS RAPIDE AUX RESSOURCES ─────────────────────────────────── -->
    <div class="section bg-muted/40">
    <div class="container-custom">
      <div class="max-w-3xl mx-auto text-center mb-10">
        <h2 class="heading-2 mb-3">Ressources pédagogiques</h2>
        <p class="text-muted-foreground">
          Accédez directement aux cours, TD et examens de votre niveau.
        </p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-3xl mx-auto">

        <!-- L1 -->
        <RouterLink to="/ressources/L1" class="resources-card resources-card--blue">
          <div class="resources-card-level">L1</div>
          <div class="resources-card-body">
            <p class="resources-card-title">Licence 1</p>
            <p class="resources-card-sub">Algèbre · Analyse · Physique · NTIC</p>
          </div>
          <svg class="resources-card-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </RouterLink>

        <!-- L2 -->
        <RouterLink to="/ressources/L2" class="resources-card resources-card--green">
          <div class="resources-card-level">L2</div>
          <div class="resources-card-body">
            <p class="resources-card-title">Licence 2</p>
            <p class="resources-card-sub">Topologie · Probabilités · Mécanique</p>
          </div>
          <svg class="resources-card-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </RouterLink>

        <!-- L3 -->
        <RouterLink to="/ressources/L3" class="resources-card resources-card--purple">
          <div class="resources-card-level">L3</div>
          <div class="resources-card-body">
            <p class="resources-card-title">Licence 3</p>
            <p class="resources-card-sub">MF · MA · PAAC</p>
          </div>
          <svg class="resources-card-arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </RouterLink>

      </div>
    </div>
    </div>

  </div>
</template>

<style scoped>
/* ═══════════════════════════════════════════════════════
   HERO — TABLEAU NOIR / CHALKBOARD
═══════════════════════════════════════════════════════ */
.hero-section {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
}

/* ── Chalkboard base ────────────────────────────────── */
.chalk-board {
  position: absolute;
  inset: 0;
  z-index: 0;
  background-color: #0f1e2e;
  background-image:
    /* Fabric/felt texture via SVG noise */
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E"),
    /* Subtle depth radials */
    radial-gradient(ellipse at 25% 55%, #162540 0%, #0f1e32 45%, #0b1826 100%);
  background-size: 300px 300px, cover;
}

/* ── Notebook ruled lines ───────────────────────────── */
.chalk-lines {
  position: absolute;
  inset: 0;
  z-index: 1;
  background-image: repeating-linear-gradient(
    to bottom,
    transparent 0px,
    transparent 47px,
    rgba(255,255,255,0.026) 47px,
    rgba(255,255,255,0.026) 48px
  );
}

/* ── Math SVG layer ─────────────────────────────────── */
.chalk-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
}

/* ── Vignette ───────────────────────────────────────── */
.chalk-vignette {
  position: absolute;
  inset: 0;
  z-index: 3;
  background:
    radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(8,16,28,0.6) 100%),
    linear-gradient(to right,
      rgba(8,16,28,0.85) 0%,
      rgba(8,16,28,0.55) 42%,
      rgba(8,16,28,0.1)  68%,
      transparent         100%
    );
}

/* ── Content ────────────────────────────────────────── */
.hero-content {
  position: relative;
  z-index: 4;
  width: 100%;
  padding-top: 7rem;
  padding-bottom: 7rem;
}

.hero-inner { max-width: 620px; }

/* ── Badge ──────────────────────────────────────────── */
.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255,255,255,0.055);
  border: 1px solid rgba(255,255,255,0.16);
  color: rgba(210,228,255,0.72);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  padding: 5px 15px;
  border-radius: 3px;
  margin-bottom: 2.2rem;
  animation: chalk-in 0.7s ease both;
}

/* ── Title ──────────────────────────────────────────── */
.hero-title {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  margin-bottom: 1.6rem;
  animation: chalk-in 0.7s 0.12s ease both;
}

.hero-title-main {
  font-family: 'Georgia', 'Times New Roman', serif;
  font-size: clamp(5rem, 11vw, 9.5rem);
  font-weight: 700;
  line-height: 0.88;
  letter-spacing: -0.02em;
  /* Chalky white — slightly uneven via gradient */
  background: linear-gradient(168deg,
    rgba(255,255,255,1)    0%,
    rgba(220,235,255,0.97) 35%,
    rgba(180,210,255,0.88) 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  text-shadow: none;
  filter: drop-shadow(0 0 28px rgba(255,255,255,0.07));
}

.hero-title-rule {
  display: block;
  width: 72px;
  height: 2px;
  background: linear-gradient(to right, rgba(180,210,255,0.4), transparent);
  border-radius: 1px;
  margin: 2px 0;
}

.hero-title-sub {
  font-family: 'Georgia', 'Times New Roman', serif;
  font-size: clamp(1rem, 2vw, 1.28rem);
  font-weight: 400;
  font-style: italic;
  letter-spacing: 0.015em;
  color: rgba(190,215,255,0.7);
  line-height: 1.5;
}

/* ── Description ────────────────────────────────────── */
.hero-description {
  font-size: 0.98rem;
  line-height: 1.85;
  color: rgba(180,210,248,0.68);
  max-width: 490px;
  margin-bottom: 2.4rem;
  animation: chalk-in 0.7s 0.22s ease both;
}
.hero-description strong {
  color: rgba(220,238,255,0.9);
  font-weight: 600;
}

/* ── Buttons ────────────────────────────────────────── */
.hero-cta {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  animation: chalk-in 0.7s 0.32s ease both;
}

.hero-btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  background: rgba(255,255,255,0.92);
  color: #0b1a2e;
  font-weight: 800;
  font-size: 0.88rem;
  letter-spacing: 0.03em;
  padding: 13px 30px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  box-shadow: 0 3px 18px rgba(0,0,0,0.4), 0 1px 0 rgba(255,255,255,0.1) inset;
  transition: transform 0.18s ease, background 0.18s ease, box-shadow 0.18s ease;
}
.hero-btn-primary:hover {
  background: #fff;
  transform: translateY(-2px);
  box-shadow: 0 8px 30px rgba(0,0,0,0.45);
}
.hero-btn-primary svg { transition: transform 0.18s ease; }
.hero-btn-primary:hover svg { transform: translateX(4px); }

.hero-btn-secondary {
  display: inline-flex;
  align-items: center;
  background: transparent;
  color: rgba(190,215,255,0.78);
  font-weight: 600;
  font-size: 0.88rem;
  letter-spacing: 0.03em;
  padding: 13px 30px;
  border-radius: 4px;
  border: 1px solid rgba(190,215,255,0.25);
  cursor: pointer;
  transition: background 0.18s ease, border-color 0.18s ease, color 0.18s ease;
}
.hero-btn-secondary:hover {
  background: rgba(255,255,255,0.06);
  border-color: rgba(190,215,255,0.48);
  color: rgba(220,238,255,0.92);
}

/* ── Scroll hint ────────────────────────────────────── */
.hero-scroll {
  margin-top: 4rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
  animation: chalk-in 0.7s 0.5s ease both;
}
.hero-scroll-chevron {
  width: 16px;
  height: 9px;
  border-right: 1.5px solid rgba(180,210,248,0.32);
  border-bottom: 1.5px solid rgba(180,210,248,0.32);
  transform: rotate(45deg);
  margin-left: 3px;
  animation: bounce-down 1.9s ease-in-out infinite;
}
.hero-scroll-chevron:nth-child(2) {
  animation-delay: 0.28s;
  opacity: 0.45;
}

/* ── Keyframes ──────────────────────────────────────── */
@keyframes chalk-in {
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes bounce-down {
  0%, 100% { transform: rotate(45deg) translateY(0);   opacity: 0.45; }
  50%       { transform: rotate(45deg) translateY(5px); opacity: 0.9; }
}

/* ═══════════════════════════════════════════════════════
   RESOURCES QUICK ACCESS
═══════════════════════════════════════════════════════ */
.resources-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem 1.4rem;
  border-radius: 12px;
  border: 2px solid transparent;
  background: var(--card);
  text-decoration: none;
  transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
}
.resources-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.1);
}
.resources-card-level {
  font-family: 'Georgia', serif;
  font-size: 1.6rem;
  font-weight: 700;
  width: 3rem;
  height: 3rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.resources-card-body { flex: 1; }
.resources-card-title {
  font-weight: 700;
  font-size: 0.95rem;
  margin-bottom: 2px;
}
.resources-card-sub {
  font-size: 0.75rem;
  opacity: 0.65;
}
.resources-card-arrow {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  opacity: 0.4;
  transition: transform 0.18s ease, opacity 0.18s ease;
}
.resources-card:hover .resources-card-arrow {
  transform: translateX(4px);
  opacity: 0.8;
}

.resources-card--blue  { border-color: #bfdbfe; }
.resources-card--blue:hover { border-color: #3b82f6; }
.resources-card--blue .resources-card-level  { background: #eff6ff; color: #2563eb; }
.resources-card--blue .resources-card-title  { color: #1d4ed8; }
.resources-card--blue .resources-card-arrow  { color: #3b82f6; }

.resources-card--green { border-color: #bbf7d0; }
.resources-card--green:hover { border-color: #22c55e; }
.resources-card--green .resources-card-level { background: #f0fdf4; color: #16a34a; }
.resources-card--green .resources-card-title { color: #15803d; }
.resources-card--green .resources-card-arrow { color: #22c55e; }

.resources-card--purple { border-color: #e9d5ff; }
.resources-card--purple:hover { border-color: #a855f7; }
.resources-card--purple .resources-card-level { background: #faf5ff; color: #7c3aed; }
.resources-card--purple .resources-card-title { color: #6d28d9; }
.resources-card--purple .resources-card-arrow { color: #a855f7; }

:global(.dark) .resources-card--blue  { border-color: #1e3a5f; }
:global(.dark) .resources-card--blue .resources-card-level  { background: #1e3a5f; color: #93c5fd; }
:global(.dark) .resources-card--blue .resources-card-title  { color: #93c5fd; }
:global(.dark) .resources-card--green { border-color: #14532d; }
:global(.dark) .resources-card--green .resources-card-level { background: #14532d; color: #86efac; }
:global(.dark) .resources-card--green .resources-card-title { color: #86efac; }
:global(.dark) .resources-card--purple { border-color: #3b0764; }
:global(.dark) .resources-card--purple .resources-card-level { background: #3b0764; color: #d8b4fe; }
:global(.dark) .resources-card--purple .resources-card-title { color: #d8b4fe; }
</style>
