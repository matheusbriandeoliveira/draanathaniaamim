// Add the final local files to public/ and their paths below.
// Publication requires enabled, authorized AND reviewed, plus complete media.
// Clinical case: { id, title, before, after, beforeAlt, afterAlt, enabled, authorized, reviewed }
// Experience: { id, title, type: 'video' | 'image', src, cover, alt, enabled, authorized, reviewed }
// Video cover is required; optional captions points to a Portuguese .vtt file.
// Use only approved media; never generate clinical imagery.
export const clinicalCases = []
export const experiences = []

export function approvedContent(items, kind) {
  return items.filter((item) => {
    if (item.placeholder || item.enabled !== true || item.authorized !== true || item.reviewed !== true || !item.id || !item.title) return false
    if (kind === 'case') return Boolean(item.before && item.after && item.beforeAlt && item.afterAlt)
    return Boolean(item.src && item.alt && (item.type === 'image' || (item.type === 'video' && item.cover)))
  })
}

export const casePreviews = import.meta.env?.DEV ? [
  { id: 'preview-case-1', title: 'Lentes Híbridas', placeholder: true },
  { id: 'preview-case-2', title: 'Facetas de Porcelana', placeholder: true },
  { id: 'preview-case-3', title: 'Clareamento Dental', placeholder: true },
  { id: 'preview-case-4', title: 'Implantes Dentários', placeholder: true },
] : []

export const experiencePreviews = import.meta.env?.DEV ? [
  { id: 'preview-experience-1', title: 'Relato autorizado', type: 'video', placeholder: true },
  { id: 'preview-experience-2', title: 'Conversa sobre o sorriso', type: 'video', placeholder: true },
  { id: 'preview-experience-3', title: 'Cuidado e prevenção', type: 'image', placeholder: true },
  { id: 'preview-experience-4', title: 'Entrevista com a Dra.', type: 'video', placeholder: true },
  { id: 'preview-experience-5', title: 'Dúvidas sobre tratamentos', type: 'video', placeholder: true },
  { id: 'preview-experience-6', title: 'Orientações de higiene', type: 'image', placeholder: true },
] : []
