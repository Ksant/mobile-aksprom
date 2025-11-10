import { ActivityIndicator, View, Text } from 'react-native'
import { cn } from '@/utils/cn'

export interface LoadingProps {
  message?: string
  size?: 'small' | 'large'
  className?: string
}

export function Loading({ message, size = 'large', className }: LoadingProps) {
  return (
    <View className={cn('flex-1 items-center justify-center p-4 bg-background', className)}>
      <ActivityIndicator size={size} color="hsl(var(--primary))" />
      {message && (
        <Text className="text-muted-foreground mt-4 text-center text-base">{message}</Text>
      )}
    </View>
  )
}

/**
 * Usage:
 *
 * if (isLoading) {
 *   return <Loading message="Loading data..." />
 * }
 */
