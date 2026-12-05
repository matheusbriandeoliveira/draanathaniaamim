export const popupInterval = 7 * 24 * 60 * 60 * 1000
export function canOfferAppointment({ now, lastShown, mapVisible = false, contacted = false, blocked = false, home = true, visible = true }) {
  if (!home || !visible || blocked || contacted) return false
  if (!mapVisible) return false
  return !Number.isFinite(lastShown) || (now >= lastShown && now - lastShown >= popupInterval)
}
export function isAppointmentLink(href) {
  try {
    const url = new URL(href, 'https://local.invalid')
    return url.hostname === 'wa.me' || ['api.whatsapp.com', 'web.whatsapp.com'].includes(url.hostname) || url.protocol === 'tel:'
  } catch { return false }
}
