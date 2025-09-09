import { useEffect, useState } from "react";
import { View, StyleSheet, Text } from "react-native";

export const Summary = ({ proptdata }) => {
  const [price, setPrice] = useState(0);
  useEffect(() => {
    const calculatePrice = (quantity) => {
      const unitPrice = 50;
      const total = quantity * unitPrice;
      setPrice(total);
    };
    calculatePrice(proptdata);
  }, [proptdata]);
  return (
    <View style={styles.summaryContainer}>
      <Text style={styles.text}>Summary: {price} THB</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 28,
    padding: 12,
    margin: 10,
  },
});

export default Summary;
