import * as React from "react"
import { cn } from "@/lib/utils"

interface ProgressBarProps {
  percentage: number
  color?: "primary" | "secondary" | "accent" | "success" | "warning" | "destructive"
  label?: string
  showPercentage?: boolean
  className?: string
}

const ProgressBar = React.forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ percentage, color = "primary", label, showPercentage = true, className }, ref) => {
    const colorVariants = {
      primary: "bg-primary",
      secondary: "bg-secondary", 
      accent: "bg-accent",
      success: "bg-secondary",
      warning: "bg-accent",
      destructive: "bg-destructive"
    }

    return (
      <div ref={ref} className={cn("space-y-2", className)}>
        {(label || showPercentage) && (
          <div className="flex items-center justify-between">
            {label && <span className="text-sm font-medium">{label}</span>}
            {showPercentage && (
              <span className="text-sm text-muted-foreground">{percentage}%</span>
            )}
          </div>
        )}
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className={cn("h-2 rounded-full transition-all duration-300", colorVariants[color])}
            style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
          />
        </div>
      </div>
    )
  }
)
ProgressBar.displayName = "ProgressBar"

export { ProgressBar }