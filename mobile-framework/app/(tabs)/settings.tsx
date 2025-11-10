import { View, Text, Pressable } from 'react-native'
import { useAppStore } from '@/stores/app-store'

export default function SettingsTab() {
  const { user, setUser, logout } = useAppStore()

  const handleLogin = () => {
    setUser({
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
    })
  }

  return (
    <View className="flex-1 items-center justify-center bg-background p-4">
      <Text className="text-2xl font-bold text-foreground mb-8">
        Settings Tab
      </Text>

      {user ? (
        <View className="items-center">
          <Text className="text-foreground mb-2">Welcome, {user.name}!</Text>
          <Text className="text-muted-foreground mb-4">{user.email}</Text>
          <Pressable
            onPress={logout}
            className="bg-destructive px-6 py-3 rounded-lg active:opacity-80"
          >
            <Text className="text-destructive-foreground font-semibold">
              Logout
            </Text>
          </Pressable>
        </View>
      ) : (
        <View className="items-center">
          <Text className="text-muted-foreground mb-4">
            You are not logged in
          </Text>
          <Pressable
            onPress={handleLogin}
            className="bg-primary px-6 py-3 rounded-lg active:opacity-80"
          >
            <Text className="text-primary-foreground font-semibold">
              Login
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  )
}
