import { View, Text } from 'react-native'
import type { ReactNode } from 'react'
import { Button } from './button'
import { cn } from '@/utils/cn'

export interface EmptyStateProps {
  title: string
  description?: string
  icon?: ReactNode
  action?: {
    label: string
    onPress: () => void
  }
  className?: string
}

export function EmptyState({ title, description, icon, action, className }: EmptyStateProps) {
  return (
    <View className={cn('flex-1 items-center justify-center p-8 bg-background', className)}>
      {icon && <View className="mb-4">{icon}</View>}

      <Text className="text-lg font-semibold text-foreground text-center mb-2">{title}</Text>

      {description && (
        <Text className="text-sm text-muted-foreground text-center mb-6">{description}</Text>
      )}

      {action && (
        <Button variant="default" size="md" onPress={action.onPress}>
          {action.label}
        </Button>
      )}
    </View>
  )
}

/**
 * Usage:
 *
 * if (!data || data.length === 0) {
 *   return (
 *     <EmptyState
 *       title="No items found"
 *       description="Try adding some items to get started"
 *       action={{
 *         label: "Add Item",
 *         onPress: () => router.push('/items/create')
 *       }}
 *     />
 *   )
 * }
 */
