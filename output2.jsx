import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

const ChatItem = () => {
  return (
    <View style={styles.container}>
      {/* Avatar + Badge */}
      <View style={styles.avatarWrapper}>
        <Image
          source={{ uri: "https://placehold.co/64x64.png" }}
          style={styles.avatar}
        />

        <View style={styles.badge}>
          <Text style={styles.badgeText}>3</Text>
        </View>
      </View>

      {/* Middle Content */}
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.name}>Ellen Lamberta</Text>
          <Text style={styles.time}>04:04AM</Text>
        </View>

        <Text style={styles.message}>Hey! How&apos;s it going?</Text>
      </View>
    </View>
  );
};

export default ChatItem;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  avatarWrapper: {
    marginRight: 12,
  },

  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },

  badge: {
    position: "absolute", // only for overlay (valid use)
    right: -2,
    bottom: -2,
    backgroundColor: "red",
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },

  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "bold",
  },

  content: {
    flex: 1,
    justifyContent: "center",
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },

  name: {
    fontSize: 16,
    fontWeight: "600",
  },

  time: {
    fontSize: 12,
    color: "#888",
  },

  message: {
    fontSize: 14,
    color: "#444",
  },
});