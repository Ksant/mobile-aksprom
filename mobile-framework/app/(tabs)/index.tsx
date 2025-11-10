import { View, Text, Pressable } from 'react-native'
import { useAppStore } from '@/stores/app-store'

export default function HomeTab() {
  const { user, theme, toggleTheme } = useAppStore()

  return (
    <View className="flex-1 items-center justify-center bg-background p-4">
      <Text className="text-2xl font-bold text-foreground mb-4">
        Home Tab
      </Text>

      <Text className="text-muted-foreground mb-2">
        Current theme: {theme}
      </Text>

      <Pressable
        onPress={toggleTheme}
        className="bg-primary px-6 py-3 rounded-lg active:opacity-80"
      >
        <Text className="text-primary-foreground font-semibold">
          Toggle Theme
        </Text>
      </Pressable>

      <View className="mt-8">
        <Text className="text-sm text-muted-foreground">
          User: {user ? user.name : 'Not logged in'}
        </Text>
      </View>
    </View>
  )
}
