import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

const ChatItem = () => {
  return (
    <View style={styles.container}>
      {/* Avatar */}
      <Image
        source={{ uri: "https://placehold.co/64x64.png" }}
        style={styles.avatar}
      />

      {/* Name */}
      <Text style={styles.name}>Ellen Lamberta</Text>

      {/* Time */}
      <Text style={styles.time}>04:04AM</Text>

      {/* Message */}
      <Text style={styles.message}>Hey! How&apos;s it going?</Text>

      {/* Notification Badge */}
      <View style={styles.badge}>
        <View style={styles.badgeCircle} />
        <Text style={styles.badgeText}>3</Text>
      </View>
    </View>
  );
};

export default ChatItem;

const styles = StyleSheet.create({
  container: {
    width: 365.45,
    height: 63.74,
    position: "relative",
  },

  avatar: {
    position: "absolute",
    left: 15.93,
    top: 0,
    width: 63.74,
    height: 63.74,
    borderRadius: 32,
  },

  name: {
    position: "absolute",
    left: 100.92,
    top: 6,
    fontSize: 16,
    fontWeight: "600",
  },

  time: {
    position: "absolute",
    right: 0,
    top: 6,
    fontSize: 12,
    color: "#888",
  },

  message: {
    position: "absolute",
    left: 100.92,
    top: 30,
    fontSize: 14,
    color: "#444",
    width: 200,
  },

  badge: {
    position: "absolute",
    left: 58.43,
    top: 44,
    width: 19.12,
    height: 19.12,
    alignItems: "center",
    justifyContent: "center",
  },

  badgeCircle: {
    position: "absolute",
    width: 19.12,
    height: 19.12,
    borderRadius: 10,
    backgroundColor: "red",
  },

  badgeText: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
});