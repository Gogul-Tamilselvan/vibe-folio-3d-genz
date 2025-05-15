
import React, { createContext, useContext } from "react"
import { TooltipProps } from "recharts"

type TooltipContentProps = {
  active?: boolean
  payload?: any[]
  label?: string
}

interface ChartConfigContext {
  config: Record<string, {
    label: string
    theme: {
      light: string
      dark: string
    }
  }>
}

const defaultContext: ChartConfigContext = {
  config: {},
}

const ChartConfigContext = createContext<ChartConfigContext>(defaultContext)

export function ChartContainer({ 
  config, 
  children 
} : { 
  config: ChartConfigContext["config"]
  children: React.ReactNode 
}) {
  return (
    <ChartConfigContext.Provider value={{ config }}>
      {children}
    </ChartConfigContext.Provider>
  )
}

export function ChartTooltip({ 
  children, 
  className, 
  ...props 
}: React.ComponentPropsWithoutRef<"div"> & {
  content?: React.ReactNode
}) {
  return children ? children : <ChartTooltipContent {...props} />
}

export function ChartTooltipContent({
  active,
  payload,
  label,
  className,
  ...props
}: TooltipContentProps & React.ComponentPropsWithoutRef<"div">) {
  const { config } = useContext(ChartConfigContext)

  if (!active || !payload?.length) {
    return null
  }

  return (
    <div
      className="rounded-lg border bg-background p-2 shadow-md"
      {...props}
    >
      <div className="grid gap-0.5">
        {label && <div className="text-xs font-medium">{label}</div>}
        {payload.map((item: any, i: number) => {
          const color = item?.color || config[item?.dataKey]?.theme?.light || "#888"
          const name = item?.name || config[item?.dataKey]?.label || item?.dataKey

          return (
            <div key={`item-${i}`} className="flex items-center gap-1 text-xs">
              <div
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span>{name}: </span>
              <span className="font-medium">{item.value}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
