import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function CustomButton({ title, onPress, variant = 'primary', icon }) {
  const outlined = variant === 'outline';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        outlined ? styles.outlined : styles.filled,
        pressed && styles.pressed,
      ]}
    >
      {icon ? <View style={styles.iconBox}>{icon}</View> : null}
      <Text style={[styles.label, outlined && styles.outlinedLabel]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
  },
  filled: {
    backgroundColor: '#2F6FED',
    borderColor: '#2F6FED',
  },
  outlined: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5E7EB',
  },
  pressed: {
    opacity: 0.7,
  },
  iconBox: {
    marginRight: 10,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  outlinedLabel: {
    color: '#111827',
  },
});
