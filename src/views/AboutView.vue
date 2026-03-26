<script setup>
import { RouterLink } from 'vue-router'
import { ref, onMounted, onUnmounted } from 'vue'

const missions = [
  'Nous sommes une Association engagée à représenter, soutenir et accompagner les étudiants de la Mention Mathématiques et Informatique de l\'Université d\'Antananarivo.',
  'Nous sommes là pour coopérer activement avec la Mention Mathématiques et Informatique.',
  'Nous sommes engagés à promouvoir les mathématiques et leur importance dans la communauté.',
]

const currentMission = ref(0)
const visible = ref(true)
let interval = null

const rotateMission = () => {
  visible.value = false
  setTimeout(() => {
    currentMission.value = (currentMission.value + 1) % missions.length
    visible.value = true
  }, 400)
}

onMounted(() => { interval = setInterval(rotateMission, 4000) })
onUnmounted(() => clearInterval(interval))

const stats = [
  { value: '700+', label: 'Étudiants membres' },
  { value: '2012', label: 'Année de fondation' },
  { value: '50+', label: 'Événements organisés' },
  { value: '100%', label: 'Engagement' },
]

const objectives = [
  {
    keyword: '',
    text: 'Nous sommes une Association engagée à représenter et soutenir et accompagner les étudiants de la Mention Mathématiques et Informatique de l’Université d’Antananarivo. ',
  },
  {
    keyword: '',
    text: 'Nous sommes là pour coopérer activement avec la Mention Mathématiques et Informatique. ',
  },
  {
    keyword: '',
    text: 'Nous sommes engagés à promouvoir les mathématiques et leur importance dans la communauté.   ',
  },
]

const team = [
  { role: 'Président',         name: 'Mamy Lalaina ANDRIAMANANJARA', description: 'Direction générale de l\'association' },
  { role: 'Vice-Président',    name: 'Andry Nirina RABEMANDA', description: 'Assistance à la direction' },
  { role: 'Secrétaire Général',name: 'Zo Sarobidy NOMENJANAHARY', description: 'Gestion administrative' },
  { role: 'Trésorier',         name: 'Miora Fanantenana ANDRIAMBOLAHARIMANITRA', description: 'Gestion financière' },
]
</script>

<template>
  <div class="about-page">

    <!-- ══ HERO ════════════════════════════════════════════ -->
    <section class="about-hero">
      <!-- Rich math decoration SVG -->
      <svg class="about-hero-deco" viewBox="0 0 1440 680" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">

        <!-- ── Sine curve + axes (right side) ─────────────── -->
        <g opacity="0.18" stroke="white" stroke-linecap="round">
          <!-- x axis -->
          <line x1="820" y1="300" x2="1380" y2="300" stroke-width="1.4"/>
          <polygon points="1380,296 1392,300 1380,304" fill="white"/>
          <!-- y axis -->
          <line x1="1020" y1="120" x2="1020" y2="340" stroke-width="1.4"/>
          <polygon points="1016,120 1020,108 1024,120" fill="white"/>
          <!-- sine wave -->
          <path d="M830,300 C860,250 890,200 920,300 S980,400 1020,300 S1090,200 1120,300 S1180,400 1220,300 S1290,220 1320,300 S1370,360 1390,300"
                stroke-width="2" fill="none" opacity="0.9"/>
          <!-- axis labels -->
          <text x="1396" y="305" font-size="13" fill="white" font-family="Georgia,serif" opacity="0.8">x</text>
          <text x="1028" y="104" font-size="13" fill="white" font-family="Georgia,serif" opacity="0.8">y</text>
          <!-- tick labels -->
          <line x1="920"  y1="295" x2="920"  y2="305" stroke-width="1"/>
          <line x1="1120" y1="295" x2="1120" y2="305" stroke-width="1"/>
          <line x1="1220" y1="295" x2="1220" y2="305" stroke-width="1"/>
          <text x="914"  y="320" font-size="11" fill="white" font-family="Georgia,serif" opacity="0.6">π</text>
          <text x="1108" y="320" font-size="11" fill="white" font-family="Georgia,serif" opacity="0.6">2π</text>
          <text x="1208" y="320" font-size="11" fill="white" font-family="Georgia,serif" opacity="0.6">3π</text>
          <!-- y=sin(x) label -->
          <text x="1310" y="200" font-size="14" fill="white" font-family="Georgia,serif" opacity="0.55">y = sin(x)</text>
        </g>

        <!-- ── Unit circle (top-right corner) ─────────────── -->
        <g opacity="0.14" stroke="white" fill="none" stroke-linecap="round">
          <circle cx="1300" cy="130" r="80" stroke-width="1.2"/>
          <!-- horizontal & vertical diameters -->
          <line x1="1215" y1="130" x2="1385" y2="130" stroke-width="0.8"/>
          <line x1="1300" y1="46"  x2="1300" y2="214" stroke-width="0.8"/>
          <!-- radius at ~45° -->
          <line x1="1300" y1="130" x2="1357" y2="73" stroke-width="1.5"/>
          <!-- angle arc -->
          <path d="M 1330,130 A 30,30 0 0 0 1321,103" stroke-width="1.2"/>
          <text x="1335" y="122" font-size="12" fill="white" font-family="Georgia,serif" opacity="0.8">θ</text>
          <!-- dot on circle -->
          <circle cx="1357" cy="73" r="3" fill="white" opacity="0.6"/>
          <!-- cos / sin projections -->
          <line x1="1357" y1="73"  x2="1357" y2="130" stroke-width="0.9" stroke-dasharray="4,3"/>
          <line x1="1300" y1="73"  x2="1357" y2="73"  stroke-width="0.9" stroke-dasharray="4,3"/>
          <text x="1270" y="105"  font-size="11" fill="white" font-family="Georgia,serif" opacity="0.65">sin θ</text>
          <text x="1320" y="148"  font-size="11" fill="white" font-family="Georgia,serif" opacity="0.65">cos θ</text>
          <!-- label -->
          <text x="1247" y="230" font-size="12" fill="white" font-family="Georgia,serif" opacity="0.5">Cercle unité</text>
        </g>

        <!-- ── Matrix top-left ─────────────────────────────── -->
        <g opacity="0.16" fill="white" font-family="Georgia,serif" font-size="15">
          <text x="48" y="90">⎡ 2  −1   0 ⎤</text>
          <text x="48" y="112">⎢ 1   3  −2 ⎥</text>
          <text x="48" y="134">⎣ 0   1   4 ⎦</text>
          <text x="48" y="162" font-size="12" opacity="0.7">det(A) = 2(12+2) + 1(4) = 32</text>
        </g>

        <!-- ── Euler identity — large centred ─────────────── -->
        <text x="720" y="80" text-anchor="middle"
              font-size="36" fill="white" font-family="Georgia,serif"
              opacity="0.11" letter-spacing="3">
          e^(iπ) + 1 = 0
        </text>

        <!-- ── Integral bottom-left ────────────────────────── -->
        <g opacity="0.18" fill="white" font-family="Georgia,serif">
          <text x="45"  y="510" font-size="52" opacity="0.9">∫</text>
          <text x="73"  y="485" font-size="13">b</text>
          <text x="69"  y="522" font-size="13">a</text>
          <text x="92"  y="505" font-size="20">f(x) dx = F(b) − F(a)</text>
          <line x1="45" y1="528" x2="370" y2="528" stroke="white" stroke-width="0.7" opacity="0.25"/>
          <text x="45"  y="550" font-size="12" opacity="0.6">Théorème fondamental de l'analyse</text>
        </g>

        <!-- ── Taylor series (mid-right) ──────────────────── -->
        <g opacity="0.14" fill="white" font-family="Georgia,serif" font-size="13">
          <text x="880" y="520">f(x) = f(a) + f'(a)(x−a) + f''(a)(x−a)²/2! + ···</text>
          <text x="880" y="542" font-size="11" opacity="0.6">Développement de Taylor en a</text>
        </g>

        <!-- ── Pythagorean triangle bottom-right ──────────── -->
        <g opacity="0.14" fill="white" font-family="Georgia,serif" stroke="white">
          <polygon points="1080,640 1200,640 1080,540"
                   stroke-width="1.3" fill="none" opacity="0.85"/>
          <!-- right angle mark -->
          <polyline points="1080,626 1094,626 1094,640" stroke-width="1.1" fill="none"/>
          <text x="1132" y="658" font-size="13">a</text>
          <text x="1064" y="595" font-size="13">b</text>
          <text x="1155" y="582" font-size="13">c</text>
          <text x="1220" y="600" font-size="20">a² + b² = c²</text>
        </g>

        <!-- ── Sigma notation (centre-right) ──────────────── -->
        <g opacity="0.13" fill="white" font-family="Georgia,serif">
          <text x="1190" y="425" font-size="12" text-anchor="middle">n=∞</text>
          <text x="1175" y="458" font-size="46">Σ</text>
          <text x="1187" y="492" font-size="12" text-anchor="middle">n=0</text>
          <text x="1228" y="462" font-size="18">xⁿ/n! = eˣ</text>
        </g>

        <!-- ── Compass circle (mid-left) ──────────────────── -->
        <g opacity="0.12" stroke="white" fill="none" stroke-linecap="round">
          <circle cx="240" cy="370" r="85" stroke-width="1.1"/>
          <circle cx="240" cy="370" r="3.5" fill="white" opacity="0.5"/>
          <!-- arm -->
          <line x1="240" y1="370" x2="288" y2="289" stroke-width="1.4"/>
          <line x1="240" y1="370" x2="325" y2="370" stroke-width="0.9"/>
          <!-- angle arc -->
          <path d="M 274,370 A 34,34 0 0 0 257,341" stroke-width="1.1"/>
          <text x="272" y="362" font-size="12" fill="white" font-family="Georgia,serif" opacity="0.7">θ</text>
        </g>

        <!-- ── Chalk dust spots ─────────────────────────────── -->
        <g fill="white" opacity="0.07">
          <circle cx="380" cy="160" r="2"/><circle cx="396" cy="172" r="1.5"/>
          <circle cx="600" cy="580" r="2.2"/><circle cx="615" cy="570" r="1.4"/>
          <circle cx="750" cy="120" r="1.8"/><circle cx="764" cy="134" r="1.2"/>
          <circle cx="500" cy="440" r="2"/><circle cx="514" cy="452" r="1.5"/>
        </g>

      </svg>

      <div class="container-custom">
        <div class="about-hero-inner">
          <div class="about-hero-label">
            <span class="about-hero-label-line"></span>
            À propos
            <span class="about-hero-label-line"></span>
          </div>
          <h1 class="about-hero-title">
            AEMIA : Une communauté,<br>une vision
          </h1>
          <div class="about-hero-sub-wrap">
            <transition name="mission-fade" mode="out-in">
              <p :key="currentMission" class="about-hero-sub">
                {{ missions[currentMission] }}
              </p>
            </transition>
            <!-- Dots indicator -->
            <div class="about-hero-dots">
              <button
                v-for="(_, i) in missions"
                :key="i"
                @click="currentMission = i; visible = true"
                :class="['about-hero-dot', { active: currentMission === i }]"
                :aria-label="`Mission ${i + 1}`"
              ></button>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll hint -->
      <div class="about-scroll" aria-hidden="true">
        <div class="about-scroll-chev"></div>
        <div class="about-scroll-chev"></div>
      </div>
    </section>

    <!-- ══ ABOUT + STATS ══════════════════════════════════ -->
    <section class="about-section">
      <div class="container-custom">
        <div class="about-grid">

          <!-- Left: text -->
          <div class="about-text-col">
            <div class="about-section-label">À propos</div>
            <h2 class="about-section-title">L'association étudiante<br>de référence en maths</h2>
            <div class="about-prose">
              <p>
                L'Association des Étudiants en Mathématiques et Informatique d'Antananarivo
                (<strong>AEMIA</strong>), fondée en <strong>2012</strong>, regroupe près de
                <strong>700 étudiants</strong>. Son siège se trouve au sein de la Mention
                Mathématiques et Informatique de l'Université d'Antananarivo.
              </p>
              <p>
                Depuis sa création, l'AEMIA œuvre à rassembler les étudiants autour d'une
                vision commune : promouvoir l'excellence académique, le bien-être de ses membres
                et la représentation étudiante au sein de l'université.
              </p>
            </div>
            <RouterLink to="/activites" class="about-link">
              Découvrir nos activités
              <svg width="15" height="15" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </RouterLink>
          </div>

          <!-- Right: stats -->
          <div class="about-stats-col">
            <div class="about-stats-grid">
              <div v-for="stat in stats" :key="stat.label" class="about-stat">
                <div class="about-stat-value">{{ stat.value }}</div>
                <div class="about-stat-label">{{ stat.label }}</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ══ OBJECTIVES ════════════════════════════════════ -->
    <section class="obj-section">
      <div class="container-custom">
        <div class="obj-inner">

          <!-- Label + title -->
          <div class="obj-head">
            <div class="about-section-label">Objectifs</div>
            <h2 class="about-section-title">Ce que nous<br>nous engageons à faire</h2>
          </div>

          <!-- List -->
          <ol class="obj-list">
            <li
              v-for="(obj, i) in objectives"
              :key="i"
              class="obj-item"
            >
              <span class="obj-number">0{{ i + 1 }}</span>
              <div class="obj-content">
                <span class="obj-keyword">{{ obj.keyword }}</span>
                {{ obj.text }}
              </div>
            </li>
          </ol>

        </div>
      </div>
    </section>

    <!-- ══ TEAM ═══════════════════════════════════════════ -->
    <section class="about-section">
      <div class="container-custom">
        <div class="about-section-label" style="text-align:center;margin-bottom:0.75rem">Notre équipe</div>
        <h2 class="about-section-title" style="text-align:center;margin-bottom:3rem">
          Une équipe dévouée<br>au service des étudiants
        </h2>

        <div class="team-grid">
          <div v-for="member in team" :key="member.role" class="team-card">
            <div class="team-avatar">{{ member.role.charAt(0) }}</div>
            <h3 class="team-role">{{ member.role }}</h3>
            <p class="team-name">{{ member.name }}</p>
            <p class="team-desc">{{ member.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ══ CTA ════════════════════════════════════════════ -->
    <section class="about-cta-section">
      <div class="container-custom">
        <div class="about-cta">
          <p class="about-cta-eyebrow">Rejoignez-nous</p>
          <h2 class="about-cta-title">Faites partie de l'AEMIA</h2>
          <p class="about-cta-desc">
            Intégrez une communauté dynamique de 700+ étudiants passionnés par les mathématiques et l'informatique.
          </p>
          <div class="about-cta-btns">
            <RouterLink to="/contact" class="about-cta-btn-primary">Nous contacter</RouterLink>
            <RouterLink to="/activites" class="about-cta-btn-secondary">Voir nos activités</RouterLink>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<style scoped>
.about-page { background: var(--background); }

/* ══ HERO ════════════════════════════════════════════ */
.about-hero {
  position: relative;
  min-height: 82vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: #0c1a2e;
  /* subtle board texture */
  background-image:
    radial-gradient(ellipse at 25% 60%, #122240 0%, #0c1a2e 55%, #081422 100%);
}

.about-hero-deco {
  position: absolute;
  inset: 0;
  width: 100%; height: 100%;
  pointer-events: none;
}

.about-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 700px;
  padding: 7rem 0 8rem;
}

.about-hero-label {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(147,197,253,0.6);
  margin-bottom: 1.5rem;
}
.about-hero-label-line {
  width: 32px; height: 1px;
  background: rgba(147,197,253,0.3);
}

.about-hero-title {
  font-family: 'Georgia', serif;
  font-size: clamp(2rem, 4.8vw, 3.8rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.02em;
  color: #fff;
  margin-bottom: 1.25rem;
  text-shadow: 0 2px 24px rgba(0,0,0,0.3);
}

.about-hero-sub {
  font-size: 1.05rem;
  line-height: 1.75;
  color: rgba(186,219,255,0.65);
  min-height: 3.5rem;
}

.about-hero-sub-wrap {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Dots */
.about-hero-dots {
  display: flex;
  gap: 6px;
}
.about-hero-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(186,219,255,0.25);
  border: none;
  cursor: pointer;
  transition: background 0.3s, transform 0.3s;
  padding: 0;
}
.about-hero-dot.active {
  background: rgba(186,219,255,0.85);
  transform: scale(1.3);
}

/* Fade transition */
.mission-fade-enter-active,
.mission-fade-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.mission-fade-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.mission-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

/* Scroll hint */
.about-scroll {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.about-scroll-chev {
  width: 16px; height: 9px;
  border-right: 1.5px solid rgba(186,219,255,0.25);
  border-bottom: 1.5px solid rgba(186,219,255,0.25);
  transform: rotate(45deg);
  animation: chev-bounce 1.9s ease-in-out infinite;
}
.about-scroll-chev:nth-child(2) { animation-delay: 0.28s; opacity: 0.4; }
@keyframes chev-bounce {
  0%,100% { transform: rotate(45deg) translateY(0); }
  50%      { transform: rotate(45deg) translateY(4px); }
}

/* ══ SHARED TYPOGRAPHY ═══════════════════════════════ */
.about-section-label {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted-foreground);
  margin-bottom: 0.75rem;
}
.about-section-title {
  font-family: 'Georgia', serif;
  font-size: clamp(1.6rem, 3vw, 2.4rem);
  font-weight: 700;
  line-height: 1.2;
  color: var(--foreground);
  margin-bottom: 0;
}

/* ══ ABOUT + STATS ═══════════════════════════════════ */
.about-section { padding: 5rem 0; }

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: center;
}
@media (max-width: 768px) {
  .about-grid { grid-template-columns: 1fr; gap: 3rem; }
}

.about-prose {
  margin: 1.5rem 0 2rem;
}
.about-prose p {
  font-size: 0.97rem;
  line-height: 1.85;
  color: var(--muted-foreground);
  margin-bottom: 1rem;
}
.about-prose strong { color: var(--foreground); font-weight: 600; }

.about-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--foreground);
  text-decoration: none;
  border-bottom: 1px solid var(--foreground);
  padding-bottom: 2px;
  transition: gap 0.18s ease;
}
.about-link:hover { gap: 12px; }

/* Stats */
.about-stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1px;
  border: 1px solid var(--border);
  border-radius: 14px;
  overflow: hidden;
  background: var(--border);
}
.about-stat {
  background: var(--card);
  padding: 2rem 1.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
.about-stat-value {
  font-family: 'Georgia', serif;
  font-size: 2.4rem;
  font-weight: 700;
  color: var(--foreground);
  line-height: 1;
}
.about-stat-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--muted-foreground);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

/* ══ OBJECTIVES ══════════════════════════════════════ */
.obj-section {
  padding: 5rem 0;
  background: var(--muted);
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
}

.obj-inner {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 5rem;
  align-items: start;
}
@media (max-width: 768px) {
  .obj-inner { grid-template-columns: 1fr; gap: 2.5rem; }
}

.obj-head { position: sticky; top: 6rem; }
.obj-head .about-section-title { margin-top: 0.5rem; }

.obj-list {
  list-style: none;
  padding: 0; margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
}

.obj-item {
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
  padding: 1.75rem 0;
  border-bottom: 1px solid var(--border);
}
.obj-item:first-child { border-top: 1px solid var(--border); }

.obj-number {
  font-family: 'Georgia', serif;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--muted-foreground);
  flex-shrink: 0;
  padding-top: 3px;
  min-width: 28px;
}

.obj-content {
  font-size: 1rem;
  line-height: 1.7;
  color: var(--muted-foreground);
}

.obj-keyword {
  font-family: 'Georgia', serif;
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--foreground);
  margin-right: 6px;
}

/* ══ TEAM ════════════════════════════════════════════ */
.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.25rem;
  max-width: 900px;
  margin: 0 auto;
}

.team-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1.75rem 1.25rem;
  text-align: center;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.team-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.07);
}

.team-avatar {
  width: 52px; height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1e40af, #0a1628);
  color: rgba(255,255,255,0.7);
  font-family: 'Georgia', serif;
  font-size: 1.4rem;
  font-weight: 700;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 1rem;
}
.team-role {
  font-family: 'Georgia', serif;
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--foreground);
  margin-bottom: 0.25rem;
}
.team-name {
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--primary);
  margin-bottom: 0.4rem;
}
.team-desc {
  font-size: 0.75rem;
  color: var(--muted-foreground);
  line-height: 1.5;
}

/* ══ CTA ═════════════════════════════════════════════ */
.about-cta-section {
  padding: 5rem 0 6rem;
  background: #0c1a2e;
}

.about-cta {
  max-width: 580px;
  margin: 0 auto;
  text-align: center;
}

.about-cta-eyebrow {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(147,197,253,0.55);
  margin-bottom: 1rem;
}
.about-cta-title {
  font-family: 'Georgia', serif;
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  font-weight: 700;
  color: #fff;
  margin-bottom: 1rem;
  line-height: 1.15;
}
.about-cta-desc {
  font-size: 0.97rem;
  line-height: 1.75;
  color: rgba(186,219,255,0.62);
  margin-bottom: 2rem;
}
.about-cta-btns {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
}
.about-cta-btn-primary {
  display: inline-flex;
  align-items: center;
  background: rgba(255,255,255,0.92);
  color: #0c1a2e;
  font-weight: 700;
  font-size: 0.88rem;
  padding: 12px 28px;
  border-radius: 6px;
  text-decoration: none;
  transition: background 0.18s ease, transform 0.18s ease;
}
.about-cta-btn-primary:hover { background: #fff; transform: translateY(-1px); }

.about-cta-btn-secondary {
  display: inline-flex;
  align-items: center;
  background: transparent;
  color: rgba(210,235,255,0.78);
  font-weight: 600;
  font-size: 0.88rem;
  padding: 12px 28px;
  border-radius: 6px;
  border: 1px solid rgba(210,235,255,0.22);
  text-decoration: none;
  transition: background 0.18s ease, border-color 0.18s ease;
}
.about-cta-btn-secondary:hover {
  background: rgba(255,255,255,0.06);
  border-color: rgba(210,235,255,0.45);
}
</style>
