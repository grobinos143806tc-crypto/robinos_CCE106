import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import students from '../../data/students';

export default function StudentDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const student = students.find((item) => item.id === String(id));

  if (!student) {
    return (
      <View style={styles.missingState}>
        <Text style={styles.missingText}>Student not found.</Text>
      </View>
    );
  }

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace('/');
  };

  return (
    <View style={styles.page}>
      <Pressable onPress={handleBack} style={styles.backButton}>
        <Text style={styles.backText}>← Back</Text>
      </Pressable>

      <ScrollView
        style={styles.imageScroll}
        contentContainerStyle={styles.imageContent}
        showsVerticalScrollIndicator={true}
        indicatorStyle="black"
        contentOffset={{ x: 0, y: 0 }}
      >
        <Image
          source={{ uri: student.image }}
          style={styles.image}
          resizeMode="cover"
        />
      </ScrollView>

      <View style={styles.content}>
        <Text style={styles.name}>{student.name}</Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>{student.category}</Text>
        </View>

        <View style={styles.infoBlock}>
          <Text style={styles.label}>Course</Text>
          <Text style={styles.value}>{student.course}</Text>
        </View>

        <View style={styles.infoBlock}>
          <Text style={styles.label}>Student ID</Text>
          <Text style={styles.value}>#{student.id}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#e5e5e5',
  },
  backButton: {
    marginTop: 0,
    marginBottom: 12,
    paddingLeft: 18,
  },
  backText: {
    fontSize: 18,
    color: '#4338ca',
    fontWeight: '700',
  },
  imageScroll: {
    width: '100%',
    maxHeight: 430,
    backgroundColor: '#b9b9b9',
    borderRadius: 32,
    overflow: 'hidden',
    marginBottom: 20,
    marginHorizontal: 0,
  },
  imageContent: {
    minHeight: 420,
  },
  image: {
    width: '100%',
    height: 820,
    backgroundColor: '#cfcfcf',
  },
  content: {
    paddingBottom: 24,
  },
  name: {
    fontSize: 34,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 12,
    paddingHorizontal: 18,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#dfe6ff',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginBottom: 28,
    marginLeft: 18,
  },
  badgeText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#3d5cf6',
  },
  infoBlock: {
    backgroundColor: 'rgba(255,255,255,0.78)',
    borderRadius: 18,
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 18,
    marginBottom: 20,
    marginHorizontal: 18,
    borderWidth: 1,
    borderColor: '#e7e7e7',
  },
  label: {
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: '#7a7a7a',
    marginBottom: 8,
    fontWeight: '700',
  },
  value: {
    fontSize: 24,
    color: '#111827',
    fontWeight: '600',
  },
  missingState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f3f4f6',
  },
  missingText: {
    fontSize: 20,
    color: '#374151',
    fontWeight: '700',
  },
});
