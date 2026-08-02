import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";

const pageId = z.string().regex(/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/);
const logicalPath = z.string().regex(/^\/(?:[a-z0-9-]+\/)*$/);
const sectionId = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        page_id: pageId,
        locale: z.enum(["en", "zh-CN"]),
        logical_path: logicalPath,
        nav_title: z.string().min(1),
        nav_group: z.string().min(1),
        nav_order: z.number().int().positive(),
        doc_type: z.enum([
          "concept",
          "tutorial",
          "how-to",
          "reference",
          "troubleshooting",
          "security",
          "operations",
          "faq",
        ]),
        status: z.enum(["fixture", "stable", "experimental", "deprecated"]),
        verified_against: z.string().min(1),
        last_reviewed: z.iso.date(),
        prerequisites: z.array(z.string().min(1)).optional(),
        section_ids: z.array(sectionId).default([]),
        previous_page_id: pageId.optional(),
        next_page_id: pageId.optional(),
        related_page_ids: z.array(pageId).default([]),
      }),
    }),
  }),
};
