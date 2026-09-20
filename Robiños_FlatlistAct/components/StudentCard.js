import { Link } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function StudentCard({ student }) {
  return (
    <Link href={`/student/${student.id}`} asChild>
      <Pressable style={styles.card}>
        <Image source={{ uri: student.image }} style={styles.image} />

        <View style={styles.infoContainer}>
          <Text style={styles.name}>{student.name}</Text>
          <Text style={styles.category}>{student.category}</Text>
          <Text style={styles.course}>{student.course}</Text>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 12,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 16,
    marginRight: 14,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 2,
  },
  category: {
    fontSize: 13,
    color: '#4f46e5',
    fontWeight: '600',
    marginBottom: 4,
  },
  course: {
    fontSize: 14,
    color: '#6b7280',
  },
});
