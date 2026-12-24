<script setup lang="ts">
import { useData } from 'vitepress'

const { frontmatter } = useData()
</script>

<template>
  <div v-if="frontmatter.canonical_url" class="rex-source-bar">
    <span class="rex-source-badge">简体中文镜像</span>
    <span class="rex-source-sep">·</span>
    <a
      :href="frontmatter.canonical_url"
      target="_blank"
      rel="noreferrer"
      class="rex-source-link"
    >
      查看英文原页 ↗
    </a>
  </div>
</template>
