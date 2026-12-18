import { getDb } from "@/lib/db/connection"
import {
  getInstitutionalDefaults,
  parseInstitutionalPage,
  type InstitutionalPageContent,
  type InstitutionalSlug,
} from "@/lib/site/institutional-pages"

export async function getInstitutionalPage(slug: InstitutionalSlug): Promise<InstitutionalPageContent> {
  const defaults = getInstitutionalDefaults(slug)
  if (!process.env.MONGODB_URI?.trim()) return defaults
  try {
    const db = await getDb()
    const doc = await db.collection("site_institutional_pages").findOne({ slug })
    if (!doc) return defaults
    return parseInstitutionalPage(slug, doc) ?? defaults
  } catch (error) {
    console.error("[institutional page]", error)
    return defaults
  }
}
