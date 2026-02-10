import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  StyleSheet,
  Text,
  View
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { fetchItem, Item } from "../api/client";

type Props = NativeStackScreenProps<RootStackParamList, "Detail">;

export default function ItemDetailScreen({ route }: Props) {
  const { id } = route.params;
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setError(null);
        const data = await fetchItem(id);
        setItem(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator />
        <Text style={styles.subtle}>Loading task…</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.errorText}>Failed to load task: {error}</Text>
      </SafeAreaView>
    );
  }

  if (!item) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.errorText}>Task not found.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.status}>{item.status}</Text>
        <Text style={styles.dateLabel}>
          Created at:{" "}
          <Text style={styles.dateValue}>
            {new Date(item.createdAt).toLocaleString()}
          </Text>
        </Text>
        <Text style={styles.sectionHeader}>Description</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 4
  },
  status: {
    fontSize: 14,
    color: "#0066cc",
    marginBottom: 8
  },
  dateLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 16
  },
  dateValue: {
    fontWeight: "500"
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4
  },
  description: {
    fontSize: 14,
    color: "#333"
  },
  subtle: {
    marginTop: 8,
    color: "#666"
  },
  errorText: {
    color: "#c00",
    textAlign: "center"
  }
});

