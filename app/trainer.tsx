import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';
import { trainerStyles } from '../styles/TrainerStyles';
import { postHand } from '@/utils/api';

const TrainerScreen = () => {
  const router = useRouter();
  const [status, setStatus] = useState('');
  const [lastHand, setLastHand] = useState<string[] | []>([]);

  const sampleHand = ['As', 'Kd', '7h', '7s'];
  const userId = `testUserId-${Date.now()}`;

  const handleSubmit = async () => {
    setStatus('Submitting...');
    try {
      await postHand({
        cards: lastHand,
        userId,
      });
      setLastHand(sampleHand);
      setStatus('Hand submitted! 🟢');
    } catch (err) {
      setStatus('Failed to submit hand ❌');
    }
  };
  return (
    <View style={trainerStyles.container}>
      <Text style={trainerStyles.title}>Trainer Screen</Text>
      <Button title="Submit Hand" onPress={handleSubmit} />
      <Text>{status}</Text>
      {lastHand && <Text>Last hand: {lastHand.join(', ')}</Text>}
      <Button
        title="Go to Training History"
        onPress={() => router.push('/training-history')}
      />
    </View>
  );
};

export default TrainerScreen;
