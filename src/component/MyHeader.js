import { View, StyleSheet, Text } from "react-native";

export const MyHeader = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.headerText}>Counting</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    padding: 20,
    backgroundColor: "#4CAF50",
    alignItems: "center",
  },
  headerText: {
    marginTop: 15,
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
  },
});

export default MyHeader;
