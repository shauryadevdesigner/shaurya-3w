import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export const ventureSchema = z.object({
  number: fields.text(),
  name: fields.text(),
  type: fields.text(),
  description: fields.textarea(),
  href: fields.url(),
  label: fields.text(),
})

export const projectSchema = z.object({
  number: fields.text(),
  name: fields.text(),
  category: fields.text(),
  text: fields.textarea(),
  href: fields.url(),
  images: z.array(fields.image()).length(3),
})

export type Venture = z.infer<typeof ventureSchema>
export type PortfolioProject = z.infer<typeof projectSchema>

export default defineConfig({
  collections: {
    ventures: defineCollection({ label: 'Ventures', body: false, titleField: 'name', schema: ventureSchema }),
    projects: defineCollection({ label: 'Projects', body: false, titleField: 'name', schema: projectSchema }),
  },
})
