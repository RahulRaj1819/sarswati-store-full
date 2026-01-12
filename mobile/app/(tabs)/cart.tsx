import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image, Alert, ActivityIndicator } from 'react-native';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { createOrder } from '@/utils/api';
import { useAuth } from '@/context/AuthContext';

export default function CartScreen() {
    const { items, removeItem, items: cartItems, clearCart, total } = useCart();
    const { user, isAuthenticated } = useAuth();
    const router = useRouter();
    const [checkingOut, setCheckingOut] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<'COD' | 'ONLINE'>('COD');

    const handleCheckout = async () => {
        if (!isAuthenticated || !user) {
            Alert.alert('Login Required', 'Please login to checkout', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Login', onPress: () => router.push('/(auth)/login') }
            ]);
            return;
        }

        if (items.length === 0) return;
        setCheckingOut(true);
        try {
            if (paymentMethod === 'ONLINE') {
                // Simulate payment processing delay
                await new Promise(resolve => setTimeout(resolve, 2000));
            }

            const userId = user.id;

            await createOrder({
                userId,
                items: items.map(item => ({ productId: item.id, quantity: item.quantity })),
                totalAmount: total,
                paymentMethod: paymentMethod, // Use selected method
            });

            Alert.alert('Success', 'Order placed successfully!', [
                {
                    text: 'OK', onPress: () => {
                        clearCart();
                        router.push('/(tabs)/shop');
                    }
                }
            ]);
        } catch (error) {
            Alert.alert('Error', 'Failed to place order');
            console.error(error);
        } finally {
            setCheckingOut(false);
        }
    };

    if (items.length === 0) {
        return (
            <View style={styles.center}>
                <Text style={styles.emptyText}>Your cart is empty</Text>
                <TouchableOpacity style={styles.shopButton} onPress={() => router.push('/(tabs)/shop')}>
                    <Text style={styles.shopButtonText}>Start Shopping</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={items}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <View style={styles.item}>
                        <Image source={{ uri: item.imageUrl || 'https://via.placeholder.com/100' }} style={styles.image} />
                        <View style={styles.info}>
                            <Text style={styles.name}>{item.name}</Text>
                            <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                            <Text style={styles.quantity}>Qty: {item.quantity}</Text>
                        </View>
                        <TouchableOpacity onPress={() => removeItem(item.id)} style={styles.removeButton}>
                            <Text style={styles.removeText}>Remove</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />
            <View style={styles.footer}>
                <View style={styles.paymentContainer}>
                    <Text style={styles.paymentTitle}>Payment Method:</Text>
                    <View style={styles.paymentOptions}>
                        <TouchableOpacity
                            style={[styles.paymentOption, paymentMethod === 'COD' && styles.selectedOption]}
                            onPress={() => setPaymentMethod('COD')}
                        >
                            <Text style={[styles.paymentText, paymentMethod === 'COD' && styles.selectedText]}>COD</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.paymentOption, paymentMethod === 'ONLINE' && styles.selectedOption]}
                            onPress={() => setPaymentMethod('ONLINE')}
                        >
                            <Text style={[styles.paymentText, paymentMethod === 'ONLINE' && styles.selectedText]}>Online (UPI/Card)</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
                <TouchableOpacity
                    style={[styles.checkoutButton, checkingOut && styles.disabledButton]}
                    onPress={handleCheckout}
                    disabled={checkingOut}
                >
                    {checkingOut ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.checkoutText}>
                            Checkout ({paymentMethod === 'COD' ? 'Cash' : 'Pay Online'})
                        </Text>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f3e5f5',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 18,
        color: '#666',
        marginBottom: 20,
    },
    shopButton: {
        backgroundColor: '#6200ea',
        padding: 12,
        borderRadius: 8,
    },
    shopButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
    listContent: {
        padding: 16,
    },
    item: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
        alignItems: 'center',
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 4,
        marginRight: 10,
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    price: {
        color: '#6200ea',
        fontWeight: 'bold',
    },
    quantity: {
        color: '#666',
        fontSize: 12,
    },
    removeButton: {
        padding: 8,
    },
    removeText: {
        color: '#d32f2f',
        fontWeight: 'bold',
    },
    footer: {
        padding: 20,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    total: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'right',
    },
    checkoutButton: {
        backgroundColor: '#6200ea',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    disabledButton: {
        backgroundColor: '#9e9e9e',
    },
    checkoutText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    paymentContainer: {
        marginBottom: 15,
    },
    paymentTitle: {
        fontWeight: 'bold',
        marginBottom: 8,
    },
    paymentOptions: {
        flexDirection: 'row',
    },
    paymentOption: {
        padding: 10,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        marginRight: 10,
    },
    selectedOption: {
        borderColor: '#6200ea',
        backgroundColor: '#f3e5f5',
    },
    paymentText: {
        color: '#333',
    },
    selectedText: {
        color: '#6200ea',
        fontWeight: 'bold',
    },
});
