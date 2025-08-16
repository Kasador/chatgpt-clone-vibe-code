import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { checkBackendHealth } from '../services/api';

export const ConnectionStatus: React.FC = () => {
  const [status, setStatus] = useState<{
    healthy: boolean;
    configured: boolean;
    loading: boolean;
  }>({
    healthy: false,
    configured: false,
    loading: true,
  });

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const health = await checkBackendHealth();
        setStatus({
          healthy: health.healthy,
          configured: health.configured,
          loading: false,
        });
      } catch (error) {
        setStatus({
          healthy: false,
          configured: false,
          loading: false,
        });
      }
    };

    checkHealth();
    
    // Check health every 30 seconds
    const interval = setInterval(checkHealth, 30000);
    
    return () => clearInterval(interval);
  }, []);

  if (status.loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.statusText}>Connecting...</Text>
      </View>
    );
  }

  if (!status.healthy) {
    return (
      <View style={[styles.container, styles.error]}>
        <Text style={styles.errorText}>⚠️ Backend Offline</Text>
      </View>
    );
  }

  if (!status.configured) {
    return (
      <View style={[styles.container, styles.warning]}>
        <Text style={styles.warningText}>⚠️ OpenAI Not Configured</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, styles.success]}>
      <Text style={styles.successText}>✅ Connected</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  error: {
    backgroundColor: '#FEE2E2',
  },
  warning: {
    backgroundColor: '#FEF3C7',
  },
  success: {
    backgroundColor: '#D1FAE5',
  },
  statusText: {
    fontSize: 12,
    color: '#6B7280',
  },
  errorText: {
    fontSize: 12,
    color: '#DC2626',
  },
  warningText: {
    fontSize: 12,
    color: '#D97706',
  },
  successText: {
    fontSize: 12,
    color: '#059669',
  },
});
