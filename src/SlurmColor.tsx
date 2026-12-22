import React, { forwardRef } from "react"

import Icon, { IconProps } from "./Icon"
import { ReactComponent as SlurmColorSvg } from "./images/SlurmColor.svg"

export const SlurmColorIcon = forwardRef<SVGSVGElement, Omit<IconProps, "component" | "ref">>(
  function InnerSlurmColorIcon(props, ref) {
    return <Icon ref={ref} component={SlurmColorSvg} {...props} />
  }
)
