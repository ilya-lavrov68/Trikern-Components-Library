import * as React from "react"

function readHashLocation() {
  if (typeof window === "undefined") return { route: "home", anchor: "" }

  const [route, rawAnchor = ""] = window.location.hash.replace(/^#\/?/, "").split("#", 2)
  let anchor = rawAnchor
  try {
    anchor = decodeURIComponent(rawAnchor)
  } catch {
    /* An invalid external fragment should not break route changes. */
  }
  return { route: route || "home", anchor }
}

/** Hash routing keeps the demo compatible with static GitHub Pages hosting. */
export function useHashRoute(): string {
  const [hashLocation, setHashLocation] = React.useState(readHashLocation)

  React.useEffect(() => {
    const onHash = () => setHashLocation(readHashLocation())
    window.addEventListener("hashchange", onHash)
    if (!window.location.hash) window.location.hash = "#/home"
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  React.useEffect(() => {
    if (!hashLocation.anchor) return
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(hashLocation.anchor)
      target?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [hashLocation.route, hashLocation.anchor])

  return hashLocation.route
}

export function navigate(id: string) {
  location.hash = `#/${id}`
  window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
}
