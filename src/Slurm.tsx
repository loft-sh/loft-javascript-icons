import React, { forwardRef } from "react"

import Icon, { IconProps } from "./Icon"
import { ReactComponent as SlurmSvg } from "./images/slurm-logo.svg"

export const SlurmIcon = forwardRef<SVGSVGElement, Omit<IconProps, "component" | "ref">>(
  function InnerSlurmIcon(props, ref) {
    return <Icon ref={ref} component={SlurmSvg} {...props} />
  }
)
