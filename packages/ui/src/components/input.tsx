import * as React from "react"

import { cn } from "@repo/ui/lib/utils"
import { Button } from "@repo/ui/components/button"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

// InputWithButton 컴포넌트
interface InputWithButtonProps extends React.ComponentProps<"input"> {
  buttonText?: string;
  onButtonClick?: () => void;
  buttonVariant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  buttonSize?: "default" | "sm" | "lg" | "icon";
  buttonClassName?: string;
}

function InputWithButton({ 
  className, 
  type, 
  buttonText = "확인",
  onButtonClick,
  buttonVariant = "default",
  buttonSize = "default",
  buttonClassName,
  ...props 
}: InputWithButtonProps) {
  return (
    <div className="flex w-full items-center space-x-2">
      <Input
        type={type}
        className={cn("flex-1", className)}
        {...props}
      />
      <Button
        type="button"
        variant={buttonVariant}
        size={buttonSize}
        className={buttonClassName}
        onClick={onButtonClick}
      >
        {buttonText}
      </Button>
    </div>
  )
}

// InputWithLabel 컴포넌트
interface InputWithLabelProps extends React.ComponentProps<"input"> {
  label?: string;
  labelClassName?: string;
  required?: boolean;
  error?: string;
  description?: string;
}

function InputWithLabel({ 
  className, 
  type, 
  label,
  labelClassName,
  required,
  error,
  description,
  id,
  ...props 
}: InputWithLabelProps) {
  const inputId = id || React.useId();

  return (
    <div className="w-full space-y-2">
      {label && (
        <label 
          htmlFor={inputId}
          className={cn(
            "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
            error && "text-destructive",
            labelClassName
          )}
        >
          {label}
          {required && <span className="text-destructive ml-1">*</span>}
        </label>
      )}
      <Input
        id={inputId}
        type={type}
        className={cn(
          error && "border-destructive focus-visible:ring-destructive/20",
          className
        )}
        {...props}
      />
      {description && !error && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
    </div>
  )
}

export { Input, InputWithButton, InputWithLabel }
