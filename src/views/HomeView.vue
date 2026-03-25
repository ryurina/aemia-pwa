<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div>

    <!-- HERO -->
    <section class="relative min-h-screen flex items-center overflow-hidden bg-[#0f1e2e]">

      <!-- Math SVG decorations -->
      <svg class="absolute inset-0 w-full h-full" viewBox="0 0 1440 800"
           preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">

        <!-- Graph axis top-right -->
        <g opacity="0.18" stroke="white" stroke-linecap="round">
          <line x1="860" y1="420" x2="1340" y2="420" stroke-width="1.5"/>
          <polygon points="1340,416 1350,420 1340,424" fill="white"/>
          <line x1="1060" y1="180" x2="1060" y2="450" stroke-width="1.5"/>
          <polygon points="1056,180 1060,168 1064,180" fill="white"/>
          <path d="M 870,420 C 900,370 930,320 960,420 S 1020,520 1060,420 S 1130,320 1160,420 S 1220,520 1260,420 S 1310,360 1340,420"
                stroke-width="2" fill="none" stroke="white" opacity="0.9"/>
          <text x="1355" y="425" font-size="14" fill="white" font-family="Georgia, serif" opacity="0.8">x</text>
          <text x="1068" y="165" font-size="14" fill="white" font-family="Georgia, serif" opacity="0.8">y</text>
          <text x="954" y="440" font-size="11" fill="white" font-family="Georgia, serif" opacity="0.6">pi</text>
          <text x="1152" y="440" font-size="11" fill="white" font-family="Georgia, serif" opacity="0.6">2pi</text>
        </g>

        <!-- Matrix top-left -->
        <g opacity="0.15" fill="white" font-family="Georgia, serif" font-size="16">
          <text x="60" y="100">a  b  c</text>
          <text x="60" y="124">d  e  f</text>
          <text x="60" y="148">g  h  i</text>
          <text x="60" y="182" font-size="12" opacity="0.75">det(A) = aei + bfg + cdh</text>
        </g>

        <!-- Euler identity -->
        <text x="720" y="95" text-anchor="middle" font-size="42" fill="white"
              font-family="Georgia, serif" opacity="0.12" letter-spacing="3">
          e^(iPi) + 1 = 0
        </text>

        <!-- Integral bottom-left -->
        <g opacity="0.17" fill="white" font-family="Georgia, serif">
          <text x="50" y="585" font-size="56" opacity="0.9">S</text>
          <text x="78" y="558" font-size="13">b</text>
          <text x="74" y="595" font-size="13">a</text>
          <text x="98" y="578" font-size="20">f(x) dx = F(b) - F(a)</text>
          <text x="50" y="626" font-size="13" opacity="0.65">Theoreme fondamental de l'analyse</text>
        </g>

        <!-- Pythagorean theorem bottom-right -->
        <g opacity="0.15" fill="white" font-family="Georgia, serif">
          <polygon points="1100,700 1240,700 1100,580"
                   stroke="white" stroke-width="1.4" fill="none" opacity="0.85"/>
          <text x="1164" y="722" font-size="15" text-anchor="middle">a</text>
          <text x="1085" y="645" font-size="15" text-anchor="middle">b</text>
          <text x="1188" y="632" font-size="15" text-anchor="middle">c</text>
          <text x="1272" y="660" font-size="22">a2 + b2 = c2</text>
        </g>

        <!-- Taylor series -->
        <g opacity="0.13" fill="white" font-family="Georgia, serif" font-size="14">
          <text x="1055" y="530">f(x) = f(a) + f'(a)(x-a)</text>
          <text x="1105" y="554">+ f''(a)(x-a)^2 / 2! + ...</text>
        </g>

        <!-- Sigma notation -->
        <g opacity="0.14" fill="white" font-family="Georgia, serif">
          <text x="1270" y="112" font-size="50">E</text>
          <text x="1278" y="148" font-size="13" text-anchor="middle">n=0</text>
          <text x="1323" y="120" font-size="20">x^n/n! = e^x</text>
        </g>

        <!-- Chalk dust -->
        <g fill="white" opacity="0.07">
          <circle cx="400" cy="200" r="2.2"/><circle cx="418" cy="212" r="1.4"/>
          <circle cx="750" cy="650" r="2.5"/><circle cx="766" cy="642" r="1.6"/>
          <circle cx="900" cy="148" r="1.8"/><circle cx="916" cy="162" r="1.2"/>
        </g>
      </svg>

      <!-- Vignette overlay -->
      <div class="absolute inset-0 bg-gradient-to-r from-[#08101c]/90 via-[#08101c]/50 to-transparent" aria-hidden="true"></div>
      <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,transparent_30%,rgba(8,16,28,0.6)_100%)]" aria-hidden="true"></div>

      <!-- Content -->
      <div class="relative z-10 container-custom w-full py-28">
        <div class="max-w-xl">

          <!-- Badge -->
          <div class="inline-flex items-center gap-2 bg-white/5 border border-white/15 text-blue-200/70 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded mb-9">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
            Université d'Antananarivo &nbsp;·&nbsp; Fondée en 2012
          </div>

          <!-- Title -->
          <h1 class="flex flex-col gap-2 mb-6">
            <span class="font-serif text-[clamp(5rem,11vw,9.5rem)] font-bold leading-none tracking-tight text-white">
              AEMIA
            </span>
            <span class="block w-16 h-0.5 bg-gradient-to-r from-blue-300/40 to-transparent rounded"></span>
            <span class="font-serif text-[clamp(1rem,2vw,1.28rem)] font-normal italic text-blue-200/70 leading-relaxed">
              Association des Étudiants en<br>
              Mathématiques &amp; Informatique d'Antananarivo
            </span>
          </h1>

          <!-- Description -->
          <p class="text-blue-200/60 text-sm leading-relaxed max-w-md mb-9">
            Nous regroupons environ <strong class="text-blue-100/90 font-semibold">700 étudiants</strong>
            de la Mention Mathématiques et Informatique au sein d'une communauté inclusive, dynamique et engagée.
          </p>

          <!-- CTA -->
          <div class="flex flex-wrap gap-4">
            <button class="inline-flex items-center gap-2 bg-white/90 hover:bg-white text-[#0b1a2e] font-extrabold text-sm tracking-wide px-7 py-3 rounded transition-all hover:-translate-y-0.5 shadow-lg">
              Rejoindre AEMIA
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </button>
            <button class="inline-flex items-center bg-transparent text-blue-200/75 hover:text-blue-100 font-semibold text-sm px-7 py-3 rounded border border-blue-200/25 hover:border-blue-200/50 hover:bg-white/5 transition-all">
              En savoir plus
            </button>
          </div>

          <!-- Scroll hint -->
          <div class="mt-14 flex flex-col gap-1.5" aria-hidden="true">
            <div class="w-3.5 h-2 border-r border-b border-blue-300/30 rotate-45 ml-1"></div>
            <div class="w-3.5 h-2 border-r border-b border-blue-300/20 rotate-45 ml-1"></div>
          </div>

        </div>
      </div>
    </section>

    <!-- STATS -->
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

      <!-- MISSIONS -->
      <div class="mt-16">
        <h2 class="heading-2 text-center mb-12">Nos Missions</h2>
        <div class="max-w-2xl mx-auto divide-y divide-border border-t border-border">

          <div class="flex gap-8 py-8">
            <span class="font-serif text-4xl font-bold text-primary-600 opacity-20 w-12 flex-shrink-0 leading-none pt-1">01</span>
            <div>
              <h3 class="text-xs font-bold uppercase tracking-widest text-foreground mb-2">
                Représenter · Soutenir · Accompagner
              </h3>
              <p class="text-muted-foreground text-sm leading-relaxed">
                Nous sommes une Association engagée à représenter, soutenir et accompagner les étudiants de la Mention Mathématiques et Informatique de l'Université d'Antananarivo.
              </p>
            </div>
          </div>

          <div class="flex gap-8 py-8">
            <span class="font-serif text-4xl font-bold text-primary-600 opacity-20 w-12 flex-shrink-0 leading-none pt-1">02</span>
            <div>
              <h3 class="text-xs font-bold uppercase tracking-widest text-foreground mb-2">Coopérer</h3>
              <p class="text-muted-foreground text-sm leading-relaxed">
                Nous sommes là pour coopérer activement avec la Mention Mathématiques et Informatique.
              </p>
            </div>
          </div>

          <div class="flex gap-8 py-8">
            <span class="font-serif text-4xl font-bold text-primary-600 opacity-20 w-12 flex-shrink-0 leading-none pt-1">03</span>
            <div>
              <h3 class="text-xs font-bold uppercase tracking-widest text-foreground mb-2">Promouvoir</h3>
              <p class="text-muted-foreground text-sm leading-relaxed">
                Nous sommes engagés à promouvoir les mathématiques et leur importance dans la communauté.
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
    </div>

    <!-- RESSOURCES RAPIDES -->
    <div class="section bg-muted/40">
    <div class="container-custom">
      <div class="max-w-3xl mx-auto text-center mb-10">
        <h2 class="heading-2 mb-3">Ressources pédagogiques</h2>
        <p class="text-muted-foreground">Accédez directement aux cours, TD et examens de votre niveau.</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">

        <RouterLink to="/ressources/L1"
          class="flex items-center gap-4 p-5 rounded-xl border-2 border-blue-200 dark:border-blue-900 bg-card hover:border-blue-400 dark:hover:border-blue-600 hover:-translate-y-1 transition-all group no-underline">
          <div class="w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-950 flex items-center justify-center font-serif text-xl font-bold text-blue-600 dark:text-blue-400 flex-shrink-0">L1</div>
          <div class="flex-1 min-w-0">
            <p class="font-bold text-sm text-blue-700 dark:text-blue-300">Licence 1</p>
            <p class="text-xs text-muted-foreground mt-0.5">Algèbre · Analyse · Physique</p>
          </div>
          <svg class="w-4 h-4 text-blue-400 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </RouterLink>

        <RouterLink to="/ressources/L2"
          class="flex items-center gap-4 p-5 rounded-xl border-2 border-green-200 dark:border-green-900 bg-card hover:border-green-400 dark:hover:border-green-600 hover:-translate-y-1 transition-all group no-underline">
          <div class="w-12 h-12 rounded-lg bg-green-50 dark:bg-green-950 flex items-center justify-center font-serif text-xl font-bold text-green-600 dark:text-green-400 flex-shrink-0">L2</div>
          <div class="flex-1 min-w-0">
            <p class="font-bold text-sm text-green-700 dark:text-green-300">Licence 2</p>
            <p class="text-xs text-muted-foreground mt-0.5">Topologie · Probabilités</p>
          </div>
          <svg class="w-4 h-4 text-green-400 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </RouterLink>

        <RouterLink to="/ressources/L3"
          class="flex items-center gap-4 p-5 rounded-xl border-2 border-purple-200 dark:border-purple-900 bg-card hover:border-purple-400 dark:hover:border-purple-600 hover:-translate-y-1 transition-all group no-underline">
          <div class="w-12 h-12 rounded-lg bg-purple-50 dark:bg-purple-950 flex items-center justify-center font-serif text-xl font-bold text-purple-600 dark:text-purple-400 flex-shrink-0">L3</div>
          <div class="flex-1 min-w-0">
            <p class="font-bold text-sm text-purple-700 dark:text-purple-300">Licence 3</p>
            <p class="text-xs text-muted-foreground mt-0.5">MF · MA · PAAC</p>
          </div>
          <svg class="w-4 h-4 text-purple-400 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </RouterLink>

      </div>
    </div>
    </div>

  </div>
</template>
