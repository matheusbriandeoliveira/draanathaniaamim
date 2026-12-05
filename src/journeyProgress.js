export function journeyProgress({ centers, viewportHeight, scrollTop, scrollHeight, reducedMotion = false }) {
  const first = centers[0]
  const last = centers[centers.length - 1]
  const distance = Math.max(0, last - first)
  const start = Math.max(0, scrollTop + first - viewportHeight * 0.72)
  const end = Math.max(start + 1, Math.min(Math.max(0, scrollHeight - viewportHeight), scrollTop + last - viewportHeight * 0.4))
  const progress = reducedMotion ? 1 : Math.min(1, Math.max(0, (scrollTop - start) / (end - start)))
  let currentStep = -1
  if (reducedMotion || scrollTop >= start) {
    const filledPosition = first + progress * distance
    for (let index = 0; index < centers.length; index += 1) {
      if (centers[index] <= filledPosition + 0.5) currentStep = index
    }
  }
  return { progress, currentStep, distance }
}
