import {
  View,
  StyleSheet,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import mockProducts from "../model/mockData";

export const ProductList = () => {
  return (
    <View style={styles.productListContainer}>
      <ScrollView style={styles.scrollView}>
        {mockProducts.map((product) => (
          <TouchableOpacity
            key={product.id}
            style={styles.productCard}
            onPress={() => null}
          >
            <Text style={styles.productId}>{product.id}</Text>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productCategory}>{product.category}</Text>
            <Text style={styles.productPrice}>ราคา: {product.price} บาท</Text>
            <Text style={styles.productExpiry}>
              วันหมดอายุ: {product.expiryDate}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  productListContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  scrollView: {
    marginVertical: 10,
  },
  productCard: {
    backgroundColor: "#fff",
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
  },
  productId: {
    color: "#888",
    fontWeight: "bold",
  },
  productName: {
    color: "#272626ff",
    fontWeight: "bold",
  },
  productCategory: {
    color: "#272626ff",
    fontWeight: "bold",
  },
  productPrice: {
    color: "#272626ff",
    fontWeight: "bold",
  },
  productExpiry: {
    color: "#272626ff",
    fontWeight: "bold",
  },
});

export default ProductList;
