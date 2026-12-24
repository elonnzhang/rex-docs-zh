import DefaultTheme from 'vitepress/theme'
import { h } from 'vue'
import SourceLink from './SourceLink.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'doc-before': () => h(SourceLink),
    })
  },
}
