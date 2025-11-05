import CategoryButton from '@/components/shared/CategoryButton';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useKids } from '../../context/KidsContext';

export default function KidDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { kids, addPoints, categories, totalPoints } = useKids();

  const kid = kids.find((k) => k.id === id);

  if (!kid) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Kid not found</Text>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.back()}
          >
            <Text style={styles.buttonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View
          style={[styles.header, { backgroundColor: kid.avatarColor }]}
        >
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarInitial}>
              {kid.name.charAt(0).toUpperCase()}
            </Text>
          </View>
          <Text style={styles.name}>{kid.name}</Text>
          <View style={styles.totalPointsContainer}>
            <Text style={styles.totalPoints}>
              🏆 {totalPoints(kid)} Total Points
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Add Points</Text>
          <Text style={styles.sectionSubtitle}>
            Tap to add points for completed tasks
          </Text>

          {categories.map((category) => (
            <CategoryButton
              key={category.id}
              category={category}
              points={kid.points[category.id] || 0}
              onAddPoint={() => addPoints(kid.id, category.id, 1)}
            />
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Point Breakdown</Text>
          {categories.map((category) => {
            const points = kid.points[category.id] || 0;
            const percentage = totalPoints(kid) > 0 
              ? ((points / totalPoints(kid)) * 100).toFixed(0) 
              : 0;
            
            return (
              <View key={category.id} style={styles.breakdownItem}>
                <Text style={styles.breakdownIcon}>{category.icon}</Text>
                <View style={styles.breakdownInfo}>
                  <Text style={styles.breakdownLabel}>{category.label}</Text>
                  <View style={styles.progressBar}>
                    <View
                      style={[
                        styles.progressFill,
                        { width: `${percentage}%` },
                      ]}
                    />
                  </View>
                </View>
                <Text style={styles.breakdownPoints}>{points} pts</Text>
              </View>
            );
          })}
        </View>

        {kid.rewards && kid.rewards.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Redeemed Rewards</Text>
            {kid.rewards.map((reward, index) => (
              <View key={index} style={styles.rewardItem}>
                <Text style={styles.rewardIcon}>{reward.icon || '🎁'}</Text>
                <View style={styles.rewardInfo}>
                  <Text style={styles.rewardName}>{reward.name}</Text>
                  <Text style={styles.rewardDate}>
                    {new Date(reward.redeemedAt).toLocaleDateString()}
                  </Text>
                </View>
                <Text style={styles.rewardCost}>{reward.cost} pts</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 32,
    alignItems: 'center',
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarInitial: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
  },
  name: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  totalPointsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  totalPoints: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  section: {
    padding: 16,
    backgroundColor: '#fff',
    marginTop: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  breakdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 8,
  },
  breakdownIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  breakdownInfo: {
    flex: 1,
  },
  breakdownLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#e0e0e0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
  },
  breakdownPoints: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    marginLeft: 12,
  },
  rewardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#FFF9E6',
    borderRadius: 8,
    marginBottom: 8,
  },
  rewardIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  rewardInfo: {
    flex: 1,
  },
  rewardName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  rewardDate: {
    fontSize: 12,
    color: '#666',
  },
  rewardCost: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#F57C00',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#5C6BC0',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});