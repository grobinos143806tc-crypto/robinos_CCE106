import { StyleSheet, Text, View } from 'react-native';

export default function StatCard(props) {
  return (
    <View style={[styles.card, { backgroundColor: props.bgColor }]}>
      <View style={styles.titleContainer}>
        {props.emoji && <Text style={styles.emoji}>{props.emoji}</Text>}
        <Text style={styles.title}>{props.title}</Text>
      </View>
      <Text style={styles.value}>{props.value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 16,
    marginVertical: 12,
    width: '100%',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    elevation: 8,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 24,
    marginRight: 10,
  },
  title: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    fontSize: 32,
    color: '#ffffff',
    fontWeight: '900',
    marginTop: 10,
    textAlign: 'center',
  },
});