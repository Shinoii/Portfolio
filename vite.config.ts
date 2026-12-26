import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages serves project repositories from /<repository-name>/.
// A user site (Shinoii.github.io) and local development use the root path.
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? ''
const base = repositoryName && repositoryName.toLowerCase() !== 'shinoii.github.io'
  ? `/${repositoryName}/`
  : '/'

export default defineConfig({
  plugins: [vue()],
  base,
})
