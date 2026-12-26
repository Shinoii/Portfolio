<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Atom,
  Braces,
  Code2,
  Github,
  Layers3,
  Mail,
  Menu,
  MessageSquareText,
  Server,
  Sparkles,
  X,
} from 'lucide-vue-next'

gsap.registerPlugin(ScrollTrigger)

const menuOpen = ref(false)
const activeSection = ref('home')
const currentYear = new Date().getFullYear()

const navigation = [
  { label: 'Главная', id: 'home' },
  { label: 'Обо мне', id: 'about' },
  { label: 'Навыки', id: 'skills' },
  { label: 'Проекты', id: 'projects' },
  { label: 'Контакты', id: 'contact' },
]

const skillGroups = [
  {
    title: 'AI & LLM',
    subtitle: 'Работа с языковыми моделями',
    icon: Atom,
    color: 'blue',
    skills: ['OpenAI / ChatGPT', 'Claude', 'Gemini', 'LLM API'],
  },
  {
    title: 'Backend',
    subtitle: 'Разработка серверной логики',
    icon: Server,
    color: 'green',
    skills: ['Python', 'FastAPI', 'Django', 'PostgreSQL', 'Redis'],
  },
  {
    title: 'Инструменты',
    subtitle: 'Среда и процессы разработки',
    icon: Code2,
    color: 'yellow',
    skills: ['Docker', 'Git', 'CI/CD'],
  },
]

const expertise = [
  {
    number: '01',
    title: 'LLM-интеграции',
    text: 'Подключение языковых моделей к приложениям через API и проектирование сценариев взаимодействия с ними.',
    icon: MessageSquareText,
    accent: 'blue',
  },
  {
    number: '02',
    title: 'Backend для AI-продуктов',
    text: 'Разработка API, бизнес-логики и серверной инфраструктуры для приложений с AI-функциональностью.',
    icon: Braces,
    accent: 'red',
  },
  {
    number: '03',
    title: 'Полноценные приложения',
    text: 'Соединение интерфейса, backend и AI-сервисов в единый пользовательский продукт.',
    icon: Layers3,
    accent: 'green',
  },
]

const githubUrl = 'https://github.com/Shinoii'
const email = 'grigo.ko2020@yandex.ru' // Замени на свой адрес электронной почты
const telegramUrl = 'https://t.me/makodex1' // Добавь ссылку на Telegram: например, 'https://t.me/username'
const contactHref = computed(() => email ? `mailto:${email}` : '#contact')

function closeMenu() {
  menuOpen.value = false
}

function setActiveSection() {
  const marker = window.scrollY + 140
  for (const item of navigation) {
    const section = document.getElementById(item.id)
    if (section && marker >= section.offsetTop && marker < section.offsetTop + section.offsetHeight) {
      activeSection.value = item.id
      return
    }
  }
}

onMounted(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!reduceMotion) {
    gsap.from('.hero-copy > *', {
      y: 22,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power3.out',
    })

    gsap.from('.hero-visual', {
      y: 28,
      opacity: 0,
      duration: 1,
      delay: 0.25,
      ease: 'power3.out',
    })

    gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
      gsap.from(element, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 88%',
          once: true,
        },
      })
    })
  }

  window.addEventListener('scroll', setActiveSection, { passive: true })
  setActiveSection()
})

onUnmounted(() => {
  window.removeEventListener('scroll', setActiveSection)
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
})
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="#home" aria-label="Константин Григорьев — на главную" @click="closeMenu">
          <span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
          <span>Константин Григорьев</span>
        </a>

        <nav class="desktop-nav" aria-label="Основная навигация">
          <a
            v-for="item in navigation"
            :key="item.id"
            :href="`#${item.id}`"
            :class="{ active: activeSection === item.id }"
          >{{ item.label }}</a>
        </nav>

        <a class="header-github" :href="githubUrl" target="_blank" rel="noreferrer">
          <Github :size="17" :stroke-width="1.8" />
          <span>GitHub</span>
          <ArrowUpRight :size="14" />
        </a>

        <button class="mobile-menu-toggle" type="button" :aria-label="menuOpen ? 'Закрыть меню' : 'Открыть меню'" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">
          <X v-if="menuOpen" :size="22" />
          <Menu v-else :size="22" />
        </button>
      </div>
      <nav v-if="menuOpen" class="mobile-nav" aria-label="Мобильная навигация">
        <a v-for="item in navigation" :key="item.id" :href="`#${item.id}`" @click="closeMenu">{{ item.label }}</a>
        <a :href="githubUrl" target="_blank" rel="noreferrer" @click="closeMenu"><Github :size="16" /> GitHub</a>
      </nav>
    </header>

    <main>
      <section id="home" class="hero-section section-anchor">
        <div class="container hero-grid">
          <div class="hero-copy">
            <div class="availability"><span class="availability-dot"></span> Открыт к профессиональным возможностям</div>
            <p class="eyebrow">AI ENGINEER <span>·</span> PYTHON DEVELOPER</p>
            <h1>Создаю приложения<br />на стыке <span class="gradient-word">AI и разработки.</span></h1>
            <p class="hero-description">Меня зовут Константин. Изучаю и применяю технологии искусственного интеллекта, разрабатываю backend-системы и интегрирую LLM в приложения.</p>
            <div class="hero-actions">
              <a class="button button-primary" href="#projects">Смотреть проекты <ArrowRight :size="17" /></a>
              <a class="button button-quiet" :href="githubUrl" target="_blank" rel="noreferrer"><Github :size="18" /> GitHub</a>
            </div>
            <div class="hero-meta">
              <span><span class="meta-dot dot-blue"></span> Python ecosystem</span>
              <span><span class="meta-dot dot-green"></span> LLM applications</span>
            </div>
          </div>

          <div class="hero-visual" aria-label="Иллюстрация технологического стека">
            <div class="visual-glow"></div>
            <div class="orbit orbit-one"></div>
            <div class="orbit orbit-two"></div>
            <div class="orbit orbit-three"></div>
            <div class="visual-core">
              <div class="core-spark"><Sparkles :size="35" :stroke-width="1.5" /></div>
              <span>AI</span>
              <small>BUILD · CONNECT · CREATE</small>
            </div>
            <div class="float-chip chip-python"><span class="chip-symbol">Py</span><span>Python</span></div>
            <div class="float-chip chip-llm"><span class="chip-symbol chip-symbol-blue"><Atom :size="17" /></span><span>LLM</span></div>
            <div class="float-chip chip-api"><span class="chip-symbol chip-symbol-green"><Braces :size="17" /></span><span>API</span></div>
            <div class="float-chip chip-data"><span class="chip-symbol chip-symbol-yellow"><Layers3 :size="16" /></span><span>Data</span></div>
            <div class="visual-caption"><span class="caption-line"></span> From idea to intelligent product</div>
          </div>
        </div>
        <a class="scroll-cue" href="#about"><span>Листайте ниже</span><ArrowDown :size="15" /></a>
      </section>

      <section id="about" class="section section-about section-anchor">
        <div class="container about-grid">
          <div class="section-heading" data-reveal>
            <p class="eyebrow">01 / ОБО МНЕ</p>
            <h2>Интересуюсь не только моделями, но и тем, <span class="text-muted">как они решают реальные задачи.</span></h2>
          </div>
          <div class="about-content" data-reveal>
            <p>Мне интересно создавать программные продукты, в которых искусственный интеллект становится полезной частью пользовательского опыта, а не просто отдельной демонстрацией технологии.</p>
            <p>Мой фокус — Python-разработка, backend-архитектура и интеграция больших языковых моделей. Изучаю инструменты и подходы, которые помогают превращать идеи в работающие приложения.</p>
            <div class="about-note"><span class="note-mark"><Sparkles :size="17" /></span><span>Ценю понятную архитектуру, практичность и постоянное развитие.</span></div>
          </div>
        </div>
      </section>

      <section id="skills" class="section skills-section section-anchor">
        <div class="container">
          <div class="section-topline" data-reveal>
            <div>
              <p class="eyebrow">02 / ТЕХНОЛОГИИ</p>
              <h2>Инструменты, с которыми <span class="text-muted">я работаю.</span></h2>
            </div>
            <p class="section-aside">Мой текущий технологический набор и направления развития.</p>
          </div>

          <div class="skill-grid">
            <article v-for="group in skillGroups" :key="group.title" class="skill-card" :class="`accent-${group.color}`" data-reveal>
              <div class="skill-card-top">
                <div class="skill-icon"><component :is="group.icon" :size="21" :stroke-width="1.8" /></div>
                <span class="skill-index">{{ group.title === 'AI & LLM' ? '01' : group.title === 'Backend' ? '02' : '03' }}</span>
              </div>
              <h3>{{ group.title }}</h3>
              <p>{{ group.subtitle }}</p>
              <div class="skill-tags"><span v-for="skill in group.skills" :key="skill">{{ skill }}</span></div>
            </article>
          </div>

          <div class="expertise-block" data-reveal>
            <div class="expertise-heading">
              <div><p class="eyebrow">НАПРАВЛЕНИЯ</p><h3>Что мне интересно создавать</h3></div>
              <span class="expertise-caption">AI × SOFTWARE ENGINEERING</span>
            </div>
            <div class="expertise-list">
              <article v-for="item in expertise" :key="item.number" class="expertise-item" :class="`expertise-${item.accent}`">
                <span class="expertise-number">{{ item.number }}</span>
                <div class="expertise-icon"><component :is="item.icon" :size="20" /></div>
                <div class="expertise-copy"><h4>{{ item.title }}</h4><p>{{ item.text }}</p></div>
                <ArrowUpRight class="expertise-arrow" :size="19" />
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" class="section projects-section section-anchor">
        <div class="container">
          <div class="section-topline" data-reveal>
            <div>
              <p class="eyebrow">03 / ПРОЕКТЫ</p>
              <h2>Практика <span class="text-muted">в процессе.</span></h2>
            </div>
            <a class="text-link" :href="githubUrl" target="_blank" rel="noreferrer">Все репозитории <ArrowUpRight :size="16" /></a>
          </div>

          <div class="projects-intro" data-reveal>
            <div class="projects-orbit" aria-hidden="true"><span></span><i></i><b></b></div>
            <div class="projects-intro-copy">
              <span class="project-status"><span></span> В разработке</span>
              <h3>Сейчас я работаю над проектами, которые скоро появятся здесь.</h3>
              <p>В портфолио будут опубликованы реальные кейсы с описанием задач, архитектурных решений, используемых технологий и ссылками на живые демо.</p>
              <a class="button button-secondary" :href="githubUrl" target="_blank" rel="noreferrer">Следить за обновлениями <ArrowUpRight :size="16" /></a>
            </div>
          </div>
          <p class="projects-footnote"><span class="footnote-dot"></span> Новые проекты и подробности будут добавляться по мере готовности.</p>
        </div>
      </section>

      <section id="contact" class="section contact-section section-anchor">
        <div class="container">
          <div class="contact-card" data-reveal>
            <div class="contact-decoration decoration-blue"></div>
            <div class="contact-decoration decoration-yellow"></div>
            <div class="contact-content">
              <p class="eyebrow">04 / КОНТАКТЫ</p>
              <h2>Давайте создавать<br /><span class="gradient-word">что-то полезное.</span></h2>
              <p>Открыт к предложениям о работе, профессиональному общению и интересным техническим задачам.</p>
              <div class="contact-actions">
                <a class="button button-primary" :href="contactHref">Написать мне <Mail :size="17" /></a>
                <a v-if="telegramUrl" class="button button-quiet" :href="telegramUrl" target="_blank" rel="noreferrer">Telegram <ArrowUpRight :size="16" /></a>
                <a class="button button-quiet" :href="githubUrl" target="_blank" rel="noreferrer"><Github :size="17" /> GitHub</a>
              </div>
            </div>
            <div class="contact-stamp" aria-hidden="true"><span>KG</span><i></i></div>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <a class="footer-brand" href="#home"><span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span> Константин Григорьев</a>
        <span class="footer-caption">Создано с интересом к технологиям <span>✳</span></span>
        <span class="copyright">© {{ currentYear }} · Все права защищены</span>
      </div>
    </footer>
  </div>
</template>
