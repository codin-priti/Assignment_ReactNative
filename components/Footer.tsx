import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface FooterProps {
  text?: string; 
}

const Footer: React.FC<FooterProps> = ({ text = "End of List" }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
};

export default Footer;

const styles = StyleSheet.create({
  container: {
    padding: 12,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    backgroundColor: "#f9f9f9",
  },
  text: {
    fontSize: 14,
    color: "#666",
  },
});
