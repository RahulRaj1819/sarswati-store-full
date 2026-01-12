import { View, Text, StyleSheet, FlatList, ActivityIndicator, Image, TouchableOpacity } from 'react-native';
import { useState, useCallback } from 'react';
import { fetchOrders } from '@/utils/api';
import { useAuth } from '@/context/AuthContext';
import { useRouter, useFocusEffect } from 'expo-router';

export default function ProfileScreen() {
    const { user, signOut, isAuthenticated } = useAuth();
    const router = useRouter();
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    useFocusEffect(
        useCallback(() => {
            if (isAuthenticated && user) {
                loadOrders(user.id);
            } else {
                setOrders([]);
            }
        }, [isAuthenticated, user])
    );

    const loadOrders = async (userId: string) => {
        setLoading(true);
        try {
            const data = await fetchOrders(userId);
            setOrders(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const renderOrderItem = ({ item }: { item: any }) => (
        <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
                <Text style={styles.orderId}>Order #{item.id.slice(0, 8)}</Text>
                <Text style={styles.orderDate}>{new Date(item.createdAt).toLocaleDateString()}</Text>
            </View>
            <View style={styles.orderBody}>
                <Text style={styles.orderStatus}>Status: <Text style={styles.statusValue}>{item.status}</Text></Text>
                <Text style={styles.orderTotal}>Total: <Text style={styles.totalValue}>${Number(item.totalAmount).toFixed(2)}</Text></Text>
            </View>
            <Text style={styles.itemCount}>{item.items.length} items</Text>
        </View>
    );

    if (!isAuthenticated) {
        return (
            <View style={styles.center}>
                <Text style={styles.message}>Please login to view your profile</Text>
                <TouchableOpacity style={styles.button} onPress={() => router.push('/(auth)/login')}>
                    <Text style={styles.buttonText}>Login</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Image
                    source={{ uri: `https://i.pravatar.cc/150?u=${user?.id}` }}
                    style={styles.avatar}
                />
                <Text style={styles.userName}>{user?.name}</Text>
                <Text style={styles.userEmail}>{user?.email}</Text>
                <TouchableOpacity onPress={signOut} style={styles.logoutButton}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.historyContainer}>
                <Text style={styles.sectionTitle}>Order History</Text>
                {loading ? (
                    <ActivityIndicator size="large" color="#6200ea" />
                ) : orders.length === 0 ? (
                    <Text style={styles.emptyText}>No orders found.</Text>
                ) : (
                    <FlatList
                        data={orders}
                        keyExtractor={item => item.id}
                        renderItem={renderOrderItem}
                        contentContainerStyle={styles.listContent}
                    />
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        backgroundColor: '#fff',
        padding: 20,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
        marginBottom: 10,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        marginBottom: 10,
    },
    userName: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    userEmail: {
        color: '#666',
        fontSize: 14,
    },
    historyContainer: {
        flex: 1,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    listContent: {
        paddingBottom: 20,
    },
    emptyText: {
        textAlign: 'center',
        color: '#888',
        marginTop: 20,
    },
    orderCard: {
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 15,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    orderId: {
        fontWeight: 'bold',
        fontSize: 14,
    },
    orderDate: {
        color: '#888',
        fontSize: 12,
    },
    orderBody: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 5,
    },
    orderStatus: {
        fontSize: 14,
        color: '#666',
    },
    statusValue: {
        fontWeight: '600',
        color: '#6200ea',
    },
    orderTotal: {
        fontSize: 14,
        color: '#666',
    },
    totalValue: {
        fontWeight: 'bold',
        color: '#000',
    },
    itemCount: {
        fontSize: 12,
        color: '#999',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    message: {
        fontSize: 18,
        color: '#666',
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#6200ea',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 5,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    logoutButton: {
        marginTop: 10,
        padding: 5,
    },
    logoutText: {
        color: '#d32f2f',
        fontWeight: 'bold',
    },
});
