import { StyleSheet } from 'react-native';

export const handBuilderStyles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#222' },
  title: { fontSize: 24, color: '#fff', marginBottom: 4, textAlign: 'center' },
  subtitle: { color: '#aaa', marginBottom: 12, textAlign: 'center' },
  card: {
    width: 38,
    height: 38,
    borderRadius: 6,
    margin: 2,
    backgroundColor: '#444',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#444',
  },
  cardSelected: {
    backgroundColor: '#0fa',
    borderColor: '#0fa',
  },
  cardText: { color: '#fff', fontSize: 18 },
  selected: { marginTop: 16, color: '#fff', textAlign: 'center' },
});
