import { Pressable, Text, ActivityIndicator, type PressableProps } from 'react-native'
import { type VariantProps, cva } from 'class-variance-authority'
import { cn } from '@/utils/cn'

const buttonVariants = cva(
  'flex-row items-center justify-center rounded-md active:opacity-80 transition-opacity',
  {
    variants: {
      variant: {
        default: 'bg-primary',
        outline: 'border-2 border-input bg-transparent',
        ghost: 'bg-transparent',
        destructive: 'bg-destructive',
      },
      size: {
        sm: 'px-3 py-1.5',
        md: 'px-4 py-2',
        lg: 'px-6 py-3',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

const textVariants = cva('font-semibold text-center', {
  variants: {
    variant: {
      default: 'text-primary-foreground',
      outline: 'text-foreground',
      ghost: 'text-foreground',
      destructive: 'text-destructive-foreground',
    },
    size: {
      sm: 'text-sm',
      md: 'text-base',
      lg: 'text-lg',
    },
  },
  defaultVariants: {
    variant: 'default',
    size: 'md',
  },
})

export interface ButtonProps
  extends PressableProps,
    VariantProps<typeof buttonVariants> {
  children: string
  loading?: boolean
  disabled?: boolean
  className?: string
}

export function Button({
  children,
  variant,
  size,
  loading,
  disabled,
  className,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <Pressable
      className={cn(buttonVariants({ variant, size }), isDisabled && 'opacity-50', className)}
      disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'outline' || variant === 'ghost' ? '#000' : '#fff'}
        />
      ) : (
        <Text className={textVariants({ variant, size })}>{children}</Text>
      )}
    </Pressable>
  )
}

/**
 * Usage:
 *
 * <Button variant="default" size="md" onPress={() => {}}>
 *   Press Me
 * </Button>
 *
 * <Button variant="outline" loading>
 *   Loading...
 * </Button>
 *
 * <Button variant="destructive" disabled>
 *   Disabled
 * </Button>
 */
