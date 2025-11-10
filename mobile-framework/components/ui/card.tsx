import { View, Text, type ViewProps } from 'react-native'
import type { PropsWithChildren } from 'react'
import { cn } from '@/utils/cn'

export interface CardProps extends PropsWithChildren<ViewProps> {
  className?: string
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <View
      className={cn('bg-card border border-border rounded-lg p-4 shadow-sm', className)}
      {...props}
    >
      {children}
    </View>
  )
}

export interface CardHeaderProps extends PropsWithChildren<{ className?: string }> {}

export function CardHeader({ children, className }: CardHeaderProps) {
  return <View className={cn('mb-4', className)}>{children}</View>
}

export interface CardTitleProps extends PropsWithChildren<{ className?: string }> {}

export function CardTitle({ children, className }: CardTitleProps) {
  return (
    <Text className={cn('text-lg font-semibold text-foreground', className)}>
      {children}
    </Text>
  )
}

export interface CardDescriptionProps extends PropsWithChildren<{ className?: string }> {}

export function CardDescription({ children, className }: CardDescriptionProps) {
  return (
    <Text className={cn('text-sm text-muted-foreground mt-1', className)}>
      {children}
    </Text>
  )
}

export interface CardContentProps extends PropsWithChildren<{ className?: string }> {}

export function CardContent({ children, className }: CardContentProps) {
  return <View className={cn('', className)}>{children}</View>
}

export interface CardFooterProps extends PropsWithChildren<{ className?: string }> {}

export function CardFooter({ children, className }: CardFooterProps) {
  return <View className={cn('mt-4 flex-row items-center', className)}>{children}</View>
}

/**
 * Usage:
 *
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Card Title</CardTitle>
 *     <CardDescription>Card description goes here</CardDescription>
 *   </CardHeader>
 *   <CardContent>
 *     <Text>Card content</Text>
 *   </CardContent>
 *   <CardFooter>
 *     <Button>Action</Button>
 *   </CardFooter>
 * </Card>
 */
