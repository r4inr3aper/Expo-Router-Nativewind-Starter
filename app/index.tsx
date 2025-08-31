import { Text, View } from "react-native";
import { Link } from 'expo-router'

export default function Index() {
  return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-5xl font-bold text-primary">Edit app/index.tsx to edit this screen.</Text>
      <Link href="/info">Click Here</Link>
    </View>
  );
}
