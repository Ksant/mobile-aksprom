import { View, Text } from 'react-native'
import { Link } from 'expo-router'

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-3xl font-bold text-foreground mb-4">
        Mobile Framework
      </Text>
      <Text className="text-muted-foreground mb-8">
        PRPs for React Native + Expo
      </Text>
      <Link href="/(tabs)" className="text-primary underline">
        Go to Tabs
      </Link>
    </View>
  )
}
