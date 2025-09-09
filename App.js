import { SafeAreaView, View } from "react-native";
import { ProductList } from "./src/component/ProductList";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ProductList />
    </SafeAreaView>
  );
}
