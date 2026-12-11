import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './schemaTypes/index.mjs'

export default defineConfig({
  name: 'default',
  title: 'Ateny Dior Portfolio',
  projectId: '9xqh9inc',
  dataset: 'production',
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
})
