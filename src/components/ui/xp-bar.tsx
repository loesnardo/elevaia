import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Trophy, Star } from "lucide-react"

const xpBarVariants = cva(
  "relative w-full",
  {
    variants: {
      size: {
        sm: "h-6",
        md: "h-8", 
        lg: "h-10"
      }
    },
    defaultVariants: {
      size: "md"
    }
  }
)

interface XPBarProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof xpBarVariants> {
  currentXP: number
  maxXP: number
  level: number
  showLevel?: boolean
  showXPText?: boolean
  animated?: boolean
}

const XPBar = React.forwardRef<HTMLDivElement, XPBarProps>(
  ({ 
    className, 
    size,
    currentXP, 
    maxXP, 
    level,
    showLevel = true,
    showXPText = true,
    animated = true,
    ...props 
  }, ref) => {
    const percentage = Math.min(100, Math.max(0, (currentXP / maxXP) * 100))
    const isNearComplete = percentage > 90

    return (
      <div ref={ref} className={cn("space-y-2", className)} {...props}>
        {/* Level and XP Display */}
        {(showLevel || showXPText) && (
          <div className="flex items-center justify-between text-xs">
            {showLevel && (
              <div className="flex items-center gap-1 font-medium text-foreground">
                <Trophy className="w-3 h-3 text-accent-primary" />
                <span>Nível {level}</span>
              </div>
            )}
            {showXPText && (
              <span className="text-muted-foreground">
                {currentXP.toLocaleString()} / {maxXP.toLocaleString()} XP
              </span>
            )}
          </div>
        )}

        {/* XP Bar Container */}
        <div className={cn(xpBarVariants({ size }), "relative overflow-hidden")}>
          {/* Background */}
          <div className="absolute inset-0 bg-muted rounded-full" />
          
          {/* Progress Fill */}
          <div 
            className={cn(
              "absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out",
              "bg-gradient-to-r from-accent-primary to-secondary",
              animated && "transition-all duration-1000",
              isNearComplete && "shadow-glow"
            )}
            style={{ width: `${percentage}%` }}
          />
          
          {/* Shine effect */}
          {animated && percentage > 0 && (
            <div 
              className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"
              style={{ 
                left: `${Math.max(0, percentage - 8)}%`,
                animationDuration: '2s'
              }}
            />
          )}

          {/* Level up sparkle */}
          {isNearComplete && (
            <div className="absolute right-1 top-1/2 -translate-y-1/2">
              <Star className="w-3 h-3 text-accent animate-pulse" />
            </div>
          )}
        </div>

        {/* Next level preview */}
        {percentage > 80 && (
          <div className="text-xs text-center text-muted-foreground">
            <span className="bg-muted px-2 py-1 rounded-full">
              {(maxXP - currentXP).toLocaleString()} XP para o próximo nível
            </span>
          </div>
        )}
      </div>
    )
  }
)

XPBar.displayName = "XPBar"

export { XPBar, xpBarVariants }
export type { XPBarProps }