// Add the final local files to public/ and their paths below.
// Publication requires enabled, authorized AND reviewed, plus complete media.
// Clinical case: { id, title, before, after, beforeAlt, afterAlt, enabled, authorized, reviewed }
// Experience: { id, title, type: 'video' | 'image', src, cover, alt, enabled, authorized, reviewed }
// Video cover is required; optional captions points to a Portuguese .vtt file.
// Use only approved media; never generate clinical imagery.
export const clinicalCases = [
  { id: 'caso-1', title: 'Caso clínico 1', hideTitle: true, before: '/antesedepois/antes-1.png', after: '/antesedepois/depois-1.png', beforeAlt: 'Sorriso no registro de diagnóstico', afterAlt: 'Sorriso no registro de conclusão', enabled: true, authorized: false, reviewed: false },
  { id: 'caso-2', title: 'Caso clínico 2', hideTitle: true, before: '/antesedepois/antes-2.png', after: '/antesedepois/depois-2.png', beforeAlt: 'Sorriso no segundo registro de diagnóstico', afterAlt: 'Sorriso no segundo registro de conclusão', enabled: true, authorized: false, reviewed: false },
  { id: 'caso-3', title: 'Caso clínico 3', hideTitle: true, before: '/antesedepois/antes-3.png', after: '/antesedepois/depois-3.png', beforeAlt: 'Sorriso no terceiro registro de diagnóstico', afterAlt: 'Sorriso no terceiro registro de conclusão', enabled: true, authorized: false, reviewed: false },
]
export const experiences = [
  { id: 'paciente-1', title: 'Relato de paciente', type: 'video', src: '/pacientes/paciente-1.mp4', cover: '/pacientes/paciente-1-capa.jpg', alt: 'Vídeo de relato de paciente', enabled: true, authorized: false, reviewed: false },
  { id: 'paciente-2', title: 'Cuidado em destaque', type: 'video', src: '/pacientes/paciente-2.mp4', cover: '/pacientes/paciente-2-capa.jpg', alt: 'Vídeo sobre o trabalho da Dra. Anathania', enabled: true, authorized: false, reviewed: false },
  { id: 'paciente-3', title: 'Dra. Anathania na mídia', type: 'video', src: '/pacientes/paciente-3.mp4', cover: '/pacientes/paciente-3-capa.jpg', alt: 'Vídeo de publicação sobre a Dra. Anathania', enabled: true, authorized: false, reviewed: false },
  { id: 'paciente-4', title: 'Histórias de sorrisos', type: 'video', src: '/pacientes/paciente-4.mp4', cover: '/pacientes/paciente-4-capa.jpg', alt: 'Vídeo de experiência de paciente', enabled: true, authorized: false, reviewed: false },
]

export function approvedContent(items, kind) {
  return items.filter((item) => {
    if (item.placeholder || item.enabled !== true || item.authorized !== true || item.reviewed !== true || !item.id || !item.title) return false
    if (kind === 'case') return Boolean(item.before && item.after && item.beforeAlt && item.afterAlt)
    return Boolean(item.src && item.alt && (item.type === 'image' || (item.type === 'video' && item.cover)))
  })
}

export const casePreviews = import.meta.env?.DEV ? [
  ...clinicalCases.filter((item) => item.enabled && !(item.authorized && item.reviewed)),
  ...[
  { id: 'preview-case-1', title: 'Lentes Híbridas', placeholder: true },
  { id: 'preview-case-2', title: 'Facetas de Porcelana', placeholder: true },
  { id: 'preview-case-3', title: 'Clareamento Dental', placeholder: true },
  { id: 'preview-case-4', title: 'Implantes Dentários', placeholder: true },
  ].slice(clinicalCases.filter((item) => item.enabled).length),
] : []

// Pending files can be reviewed locally, but never enter the production gallery.
export const experiencePreviews = import.meta.env?.DEV
  ? experiences.filter((item) => item.enabled && !(item.authorized && item.reviewed))
  : []
