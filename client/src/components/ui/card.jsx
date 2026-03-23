import * as React from "react"
import { cn } from "@/lib/utils"

const Card = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      "rounded-lg border bg-card text-card-foreground shadow-sm",
      className
    )}
    {...props}
  />
))
Card.displayName = "Card"

const CardHeader = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex flex-col space-y-1.5 p-6", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      "text-2xl font-semibold leading-none tracking-tight",
      className
    )}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("flex items-center p-6 pt-0", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

// Psychedelic variants
const PsychedelicCard = React.forwardRef(({ className, variant = "holographic", ...props }, ref) => {
  const variantClasses = {
    holographic: "holographic-card animate-holographic",
    liquid: "liquid-metal bg-size-200",
    neon: "bg-gradient-to-br from-purple-600 via-pink-500 to-blue-500 animate-neon-pulse",
    chaos: "transform transition-all duration-300 hover:scale-105 hover:rotate-1 chaos-layout"
  }

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-xl border shadow-2xl backdrop-blur-xl",
        variantClasses[variant],
        className
      )}
      {...props}
    />
  )
})
PsychedelicCard.displayName = "PsychedelicCard"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent, PsychedelicCard }
