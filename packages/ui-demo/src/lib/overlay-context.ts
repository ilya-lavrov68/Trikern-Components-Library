import * as React from "react"

/** Pause expensive live previews whenever an overlay obscures the page. */
export const DemoOverlayOpenContext = React.createContext(false)
