import { TextInput, View, Text, type TextInputProps } from 'react-native'
import { forwardRef } from 'react'
import { cn } from '@/utils/cn'

export interface InputProps extends TextInputProps {
  label?: string
  error?: string
  helperText?: string
  className?: string
}

export const Input = forwardRef<TextInput, InputProps>(
  ({ label, error, helperText, className, ...props }, ref) => {
    return (
      <View className="mb-4">
        {label && (
          <Text className="text-sm font-medium text-foreground mb-2">{label}</Text>
        )}
        <TextInput
          ref={ref}
          className={cn(
            'border border-input bg-background rounded-md px-3 py-2 text-foreground text-base',
            error && 'border-destructive',
            className
          )}
          placeholderTextColor="hsl(var(--muted-foreground))"
          {...props}
        />
        {error && <Text className="text-destructive text-sm mt-1">{error}</Text>}
        {helperText && !error && (
          <Text className="text-muted-foreground text-sm mt-1">{helperText}</Text>
        )}
      </View>
    )
  }
)

Input.displayName = 'Input'

/**
 * Usage:
 *
 * <Input
 *   label="Email"
 *   placeholder="Enter your email"
 *   error="Email is required"
 * />
 *
 * <Input
 *   label="Password"
 *   secureTextEntry
 *   helperText="At least 8 characters"
 * />
 */
