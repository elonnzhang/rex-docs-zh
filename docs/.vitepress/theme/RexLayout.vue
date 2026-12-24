<script setup lang="ts">
import { useData, useRoute, withBase } from 'vitepress'
import { computed, defineAsyncComponent, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

interface NavItem {
  text: string
  link: string
}

interface SidebarItem {
  text: string
  link: string
}

interface SidebarGroup {
  text: string
  items: SidebarItem[]
}

interface PageHeading {
  id: string
  text: string
}

const VPLocalSearchBox = __VP_LOCAL_SEARCH__
  ? defineAsyncComponent(() =>
      import('vitepress/dist/client/theme-default/components/VPLocalSearchBox.vue')
    )
  : null

const { site, theme, frontmatter, page, isDark } = useData()
const route = useRoute()

const isSearchOpen = ref(false)
const isMobileMenuOpen = ref(false)
const pageHeadings = ref<PageHeading[]>([])
const activeHeadingId = ref('')
const articleRef = ref<HTMLElement | null>(null)

const sidebarGroups = computed<SidebarGroup[]>(() => (theme.value.sidebar || []) as SidebarGroup[])
const navItems = computed<NavItem[]>(() => (theme.value.nav || []) as NavItem[])

function normalizePath(p: string): string {
  const base = site.value.base || '/'
  let out = p
  if (base !== '/' && out.startsWith(base)) {
    out = '/' + out.slice(base.length)
  }
  out = out.replace(/index\.html$/, '').replace(/\.html$/, '')
  out = out.replace(/\/+$/, '') || '/'
  return out
}

const currentPath = computed(() => normalizePath(route.path))

function isItemActive(link: string): boolean {
  const target = normalizePath(link)
  if (target === '/what-is-rex' && (currentPath.value === '/' || currentPath.value === '/what-is-rex')) {
    return true
  }
  return currentPath.value === target
}

const flatSidebarItems = computed(() => {
  const list: { text: string; link: string; section: string }[] = []
  for (const group of sidebarGroups.value) {
    for (const item of group.items) {
      list.push({ text: item.text, link: item.link, section: group.text })
    }
  }
  return list
})

const currentIndex = computed(() =>
  flatSidebarItems.value.findIndex((item) => isItemActive(item.link))
)

const currentSection = computed(() => {
  const idx = currentIndex.value
  return idx >= 0 ? flatSidebarItems.value[idx].section : ''
})

const prevItem = computed(() => {
  const idx = currentIndex.value
  return idx > 0 ? flatSidebarItems.value[idx - 1] : null
})

const nextItem = computed(() => {
  const idx = currentIndex.value
  return idx >= 0 && idx < flatSidebarItems.value.length - 1
    ? flatSidebarItems.value[idx + 1]
    : null
})

const sourceUrl = computed(() => {
  if (frontmatter.value.canonical_url) return frontmatter.value.canonical_url as string
  return 'https://www.superlogical.com/rex/docs/'
})

const headerLinks = computed(() =>
  navItems.value.filter((item) => item.text !== '下载')
)

const downloadLink = computed(() =>
  navItems.value.find((item) => item.text === '下载') || {
    text: '下载',
    link: 'https://www.superlogical.com/rex/download',
  }
)

function isExternal(url: string): boolean {
  return /^https?:\/\//.test(url)
}

function resolveLink(link: string): string {
  return isExternal(link) ? link : withBase(link)
}

function toggleTheme() {
  isDark.value = !isDark.value
}

function openSearch() {
  isMobileMenuOpen.value = false
  isSearchOpen.value = true
}

function collectHeadings() {
  const el = articleRef.value
  if (!el) {
    pageHeadings.value = []
    return
  }
  const nodes = Array.from(el.querySelectorAll('h2[id]'))
  const list: PageHeading[] = []
  for (const h of nodes) {
    // Clone to strip permalink anchor and inline badges/tags cleanly
    const clone = h.cloneNode(true) as HTMLElement
    clone.querySelectorAll('.header-anchor, .api-tag, .api-tags').forEach((n) => n.remove())
    const text = (clone.textContent || '').replace(/\u200b/g, '').trim()
    if (text) {
      list.push({ id: h.id, text })
    }
  }
  pageHeadings.value = list
  updateActiveHeading()
}

function updateActiveHeading() {
  const headings = pageHeadings.value
  if (!headings.length) {
    activeHeadingId.value = ''
    return
  }
  const scrollY = window.scrollY
  const threshold = 110
  let current = headings[0].id
  for (const h of headings) {
    const el = document.getElementById(h.id)
    if (!el) continue
    if (el.getBoundingClientRect().top <= threshold) {
      current = h.id
    } else {
      break
    }
  }
  if (scrollY < 40 && headings.length > 0) {
    current = headings[0].id
  }
  activeHeadingId.value = current
}

function isEditingContent(event: KeyboardEvent): boolean {
  const el = event.target as HTMLElement | null
  if (!el) return false
  const tag = el.tagName
  return el.isContentEditable || tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA'
}

function onKeyDown(event: KeyboardEvent) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    if (VPLocalSearchBox) openSearch()
    return
  }
  if (event.key === '/' && !isEditingContent(event) && !isSearchOpen.value) {
    event.preventDefault()
    if (VPLocalSearchBox) openSearch()
    return
  }
  if (event.key === 'Escape' && isMobileMenuOpen.value) {
    isMobileMenuOpen.value = false
  }
}

watch(
  () => route.path,
  async () => {
    isMobileMenuOpen.value = false
    await nextTick()
    requestAnimationFrame(() => {
      collectHeadings()
    })
  }
)

watch(
  () => page.value.relativePath,
  async () => {
    await nextTick()
    requestAnimationFrame(() => {
      collectHeadings()
    })
  }
)

watch(isMobileMenuOpen, (open) => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

let scrollRaf = 0
function onScroll() {
  if (scrollRaf) return
  scrollRaf = window.requestAnimationFrame(() => {
    scrollRaf = 0
    updateActiveHeading()
  })
}

onMounted(() => {
  collectHeadings()
  window.addEventListener('keydown', onKeyDown)
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeyDown)
  window.removeEventListener('scroll', onScroll)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
  if (scrollRaf) {
    window.cancelAnimationFrame(scrollRaf)
  }
})

const iconSrc = computed(() => withBase('/Icon.webp'))
const iconSrcSet = computed(
  () => `${withBase('/Icon.webp')} 1x, ${withBase('/Icon@2x.webp')} 2x, ${withBase('/Icon@3x.webp')} 3x`
)
</script>

<template>
  <div class="rex-root">
    <!-- Fixed frosted top navigation bar -->
    <header class="rex-nav">
      <a class="rex-brand" :href="withBase('/')">
        <span class="rex-brand-icon-wrap" aria-hidden="true">
          <img
            class="rex-brand-icon"
            :src="iconSrc"
            :srcset="iconSrcSet"
            alt=""
            width="122"
            height="122"
          />
        </span>
        <span class="rex-brand-name">Rex</span>
      </a>

      <nav class="rex-links" aria-label="Rex">
        <template v-for="item in headerLinks" :key="item.text">
          <a
            :href="resolveLink(item.link)"
            :target="isExternal(item.link) ? '_blank' : undefined"
            :rel="isExternal(item.link) ? 'noreferrer' : undefined"
            :aria-current="item.text === '文档' ? 'location' : undefined"
            :class="{ 'is-current': item.text === '文档' }"
          >
            {{ item.text }}<span v-if="item.text === '动态'" class="rex-ext-arrow" aria-hidden="true">↗</span>
          </a>
        </template>

        <a
          :href="sourceUrl"
          target="_blank"
          rel="noreferrer"
          class="rex-nav-origin"
        >英文原版<span class="rex-ext-arrow" aria-hidden="true">↗</span></a>

        <button
          type="button"
          class="rex-theme-toggle"
          :aria-label="isDark ? '切换到浅色模式' : '切换到深色模式'"
          :title="isDark ? '切换到浅色模式' : '切换到深色模式'"
          @click="toggleTheme"
        >
          <svg
            v-if="isDark"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
          <svg
            v-else
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>

        <a
          class="rex-download-pill"
          :href="downloadLink.link"
          target="_blank"
          rel="noreferrer"
        >{{ downloadLink.text }}</a>
      </nav>

      <button
        type="button"
        class="rex-menu-toggle"
        :aria-label="isMobileMenuOpen ? '关闭菜单' : '打开菜单'"
        :aria-expanded="isMobileMenuOpen"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <svg
          v-if="!isMobileMenuOpen"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg
          v-else
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </header>

    <!-- Mobile drawer -->
    <div v-if="isMobileMenuOpen" class="rex-mobile-drawer" role="dialog" aria-label="导航菜单">
      <div class="rex-mobile-inner">
        <button
          v-if="VPLocalSearchBox"
          type="button"
          class="rex-search-trigger edge"
          @click="openSearch"
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <circle cx="7" cy="7" r="4.5" />
            <path d="M10.5 10.5L13.5 13.5" />
          </svg>
          <span>搜索文档</span>
          <kbd class="rex-search-kbd">⌘K</kbd>
        </button>

        <nav class="rex-sidebar-nav" aria-label="文档目录">
          <div v-for="(group, gIdx) in sidebarGroups" :key="gIdx" class="rex-sidebar-group">
            <h2 v-if="group.text" class="rex-sidebar-heading">{{ group.text }}</h2>
            <ul>
              <li v-for="item in group.items" :key="item.link">
                <a
                  :href="withBase(item.link)"
                  :class="['rex-nav-link', { active: isItemActive(item.link) }]"
                  :aria-current="isItemActive(item.link) ? 'page' : undefined"
                  @click="isMobileMenuOpen = false"
                >{{ item.text }}</a>
                <ul v-if="isItemActive(item.link) && pageHeadings.length > 0" class="rex-branch-list">
                  <li v-for="heading in pageHeadings" :key="heading.id" class="rex-branch">
                    <a
                      :href="`#${heading.id}`"
                      :class="['rex-branch-link', { active: activeHeadingId === heading.id }]"
                      @click="isMobileMenuOpen = false"
                    >{{ heading.text }}</a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </nav>

        <div class="rex-mobile-footer">
          <div class="rex-mobile-links">
            <a
              v-for="item in headerLinks"
              :key="item.text"
              :href="resolveLink(item.link)"
              :target="isExternal(item.link) ? '_blank' : undefined"
              :rel="isExternal(item.link) ? 'noreferrer' : undefined"
              @click="isMobileMenuOpen = false"
            >{{ item.text }}</a>
            <a :href="sourceUrl" target="_blank" rel="noreferrer">英文原版 ↗</a>
          </div>
          <div class="rex-mobile-actions">
            <button type="button" class="rex-mobile-theme-btn edge" @click="toggleTheme">
              {{ isDark ? '切换到浅色模式' : '切换到深色模式' }}
            </button>
            <a class="rex-download-pill" :href="downloadLink.link" target="_blank" rel="noreferrer">
              {{ downloadLink.text }}
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Main single-column docs shell with floating left sidebar -->
    <div class="rex-shell">
      <aside class="rex-sidebar" aria-label="侧边导航">
        <button
          v-if="VPLocalSearchBox"
          type="button"
          class="rex-search-trigger edge"
          @click="openSearch"
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
            <circle cx="7" cy="7" r="4.5" />
            <path d="M10.5 10.5L13.5 13.5" />
          </svg>
          <span>搜索</span>
          <kbd class="rex-search-kbd">⌘K</kbd>
        </button>

        <nav class="rex-sidebar-nav" aria-label="Documentation">
          <div v-for="(group, gIdx) in sidebarGroups" :key="gIdx" class="rex-sidebar-group">
            <h2 v-if="group.text" class="rex-sidebar-heading">{{ group.text }}</h2>
            <ul>
              <li v-for="item in group.items" :key="item.link">
                <a
                  :href="withBase(item.link)"
                  :class="['rex-nav-link', { active: isItemActive(item.link) }]"
                  :aria-current="isItemActive(item.link) ? 'page' : undefined"
                >{{ item.text }}</a>

                <div
                  v-if="isItemActive(item.link) && pageHeadings.length > 0"
                  class="rex-branch-collapse"
                >
                  <ul class="rex-branch-list">
                    <li v-for="heading in pageHeadings" :key="heading.id" class="rex-branch">
                      <a
                        :href="`#${heading.id}`"
                        :class="['rex-branch-link', { active: activeHeadingId === heading.id }]"
                      >{{ heading.text }}</a>
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
        </nav>
      </aside>

      <main class="rex-main">
        <div v-if="frontmatter.canonical_url || currentSection" class="rex-article-meta">
          <span v-if="currentSection" class="rex-section-crumb">
            {{ currentSection }}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </span>
          <span v-else class="rex-section-crumb-spacer" />
          <a
            v-if="frontmatter.canonical_url"
            class="rex-origin-link"
            :href="frontmatter.canonical_url"
            target="_blank"
            rel="noreferrer"
          >查看英文原页 ↗</a>
        </div>

        <article ref="articleRef" class="rex-article">
          <Content />
        </article>

        <nav
          v-if="prevItem || nextItem"
          class="rex-pager"
          aria-label="页面导航"
        >
          <a v-if="prevItem" class="rex-pager-link prev" :href="withBase(prevItem.link)">
            <span class="rex-pager-label">← 上一页</span>
            <span class="rex-pager-title">{{ prevItem.text }}</span>
          </a>
          <span v-else />
          <a v-if="nextItem" class="rex-pager-link next" :href="withBase(nextItem.link)">
            <span class="rex-pager-label">下一页 →</span>
            <span class="rex-pager-title">{{ nextItem.text }}</span>
          </a>
        </nav>

        <footer class="rex-footer">
          <p>
            本站点为
            <a href="https://www.superlogical.com/rex/docs/" target="_blank" rel="noreferrer">Rex 官方文档</a>
            的非官方简体中文镜像 · 原文档版权归 Superlogical 所有 ·
            <a href="https://github.com/elonnzhang/rex-docs-zh" target="_blank" rel="noreferrer">GitHub</a>
          </p>
        </footer>
      </main>
    </div>

    <!-- Lazy-loaded VitePress Local Search Modal -->
    <component
      :is="VPLocalSearchBox"
      v-if="VPLocalSearchBox && isSearchOpen"
      @close="isSearchOpen = false"
    />
  </div>
</template>
