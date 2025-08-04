import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Sparkles } from "lucide-react"

const smartActionVariants = cva(
  "relative group p-6 rounded-lg border transition-all duration-300 hover:shadow-lg overflow-hidden",
  {
    variants: {
      variant: {
        primary: "bg-gradient-to-br from-accent-primary/10 to-accent-primary/5 border-accent-primary/20 hover:border-accent-primary/40",
        secondary: "bg-card border-border hover:border-border/60",
        urgent: "bg-gradient-to-br from-destructive/10 to-destructive/5 border-destructive/20 hover:border-destructive/40",
        success: "bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20 hover:border-secondary/40"
      },
      size: {
        default: "min-h-[120px]",
        compact: "min-h-[80px] p-4",
        expanded: "min-h-[160px] p-8"
      }
    },
    defaultVariants: {
      variant: "primary",
      size: "default"
    }
  }
)

const glowVariants = {
  primary: "from-accent-primary/20 to-transparent",
  secondary: "from-primary/20 to-transparent", 
  urgent: "from-destructive/20 to-transparent",
  success: "from-secondary/20 to-transparent"
}

interface SmartActionProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof smartActionVariants> {
  title: string
  description: string
  actionText: string
  priority?: "low" | "medium" | "high"
  onAction?: () => void
  icon?: React.ReactNode
  showSparkles?: boolean
}

const SmartAction = React.forwardRef<HTMLDivElement, SmartActionProps>(
  ({ 
    className, 
    variant, 
    size,
    title, 
    description, 
    actionText, 
    priority = "medium",
    onAction,
    icon,
    showSparkles = true,
    ...props 
  }, ref) => {
    const priorityColors = {
      low: "secondary",
      medium: "default", 
      high: "destructive"
    } as const

    return (
      <div
        ref={ref}
        className={cn(smartActionVariants({ variant, size }), className)}
        {...props}
      >
        {/* Animated background glow */}
        <div className={cn(
          "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
          "bg-gradient-to-r",
          glowVariants[variant || "primary"]
        )} />
        
        {/* Sparkles decoration */}
        {showSparkles && (
          <div className="absolute top-4 right-4 opacity-60">
            <Sparkles className="w-4 h-4 text-accent-primary" />
          </div>
        )}

        <div className="relative z-10 flex flex-col h-full">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              {icon && (
                <div className="w-8 h-8 rounded-lg bg-accent-primary/10 flex items-center justify-center">
                  {icon}
                </div>
              )}
              <div>
                <h3 className="font-semibold text-foreground text-base leading-tight">
                  {title}
                </h3>
                {priority !== "medium" && (
                  <Badge 
                    variant={priorityColors[priority]} 
                    className="mt-1 text-xs"
                  >
                    {priority === "high" ? "Urgente" : "Baixa prioridade"}
                  </Badge>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
            {description}
          </p>

          {/* Action Button */}
          <Button
            onClick={onAction}
            variant={variant === "primary" ? "primary" : "secondary"}
            size="sm"
            className="self-start group/btn"
          >
            {actionText}
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </div>
      </div>
    )
  }
)

SmartAction.displayName = "SmartAction"

export { SmartAction, smartActionVariants }
export type { SmartActionProps }