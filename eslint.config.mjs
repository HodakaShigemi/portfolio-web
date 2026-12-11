import { defineConfig } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import storybook from 'eslint-plugin-storybook'

export default defineConfig([
  ...nextVitals,
  ...storybook.configs['flat/recommended'],
])
