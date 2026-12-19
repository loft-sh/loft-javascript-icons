import React, { forwardRef } from "react"

import Icon from "./Icon"
import { ReactComponent as SlurmLogoSvg } from "./images/Slurm.svg"

export const SlurmLogo = forwardRef<
  SVGSVGElement,
  {
    className?: string
    style?: React.CSSProperties
  }
>(function InnerSlurmLogo(props, ref) {
  return <Icon ref={ref} component={SlurmLogoSvg} {...props} />
})
