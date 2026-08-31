import { StyleSheet, Text, View } from 'react-native';
import StatCard from './components/StatCard';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>My Custom Dashboard</Text>

      <StatCard
        title="Total Users"
        value="1,240"
        bgColor="#4f46e5"
        emoji="👥"
      />

      <StatCard
        title="Revenue"
        value="$12,450"
        bgColor="#059669"
        emoji="💰"
      />

      <StatCard
        title="Pending Issues"
        value="3"
        bgColor="#d97706"
        emoji="⚠️"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },

  header: {
    fontSize: 32,
    fontWeight: '900',
    marginBottom: 30,
    color: '#1f2937',
    textAlign: 'center',
    letterSpacing: 1,
  },
});