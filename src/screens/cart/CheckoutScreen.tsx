import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  FlatList,
  Modal,
  TextInput,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Screen from "../../components/layout/Screen";
import { RADIUS, SPACING, TYPOGRAPHY } from "../../theme";
import { SHADOW } from "../../theme/shadows";
import type { AppColors } from "../../theme";
import { useNavigation } from "@react-navigation/native";
import { getCart } from "../../services/cartService";
import apiClient from "../../services/apiClient";
import { useAuth } from "../../context/AuthContext";
import { makeStyles } from "../../utils/makeStyles";
import { useAppColors } from "../../context/ThemeContext";
import { useStripe } from "@stripe/stripe-react-native";

interface Address {
  id: string;
  type: "Home" | "Work" | "Other";
  address: string;
  isDefault: boolean;
}

interface PaymentMethod {
  id: string;
  type: "card" | "wallet" | "upi";
  name: string;
  details: string;
  isDefault: boolean;
}

// ─── Theme-aware styles ───────────────────────────────────────
const useStyles = makeStyles((colors: AppColors) =>
  StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { paddingHorizontal: SPACING.md, paddingVertical: SPACING.lg },
    loadingContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
    },
    loadingText: {
      marginTop: SPACING.md,
      ...TYPOGRAPHY.body,
      color: colors.textSecondary,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      paddingVertical: SPACING.xl,
    },
    emptyText: {
      ...TYPOGRAPHY.h2,
      color: colors.textPrimary,
      marginTop: SPACING.lg,
    },
    continueButton: {
      marginTop: SPACING.xl,
      paddingVertical: SPACING.md,
      paddingHorizontal: SPACING.lg,
      backgroundColor: colors.primary,
      borderRadius: RADIUS.md,
    },
    continueButtonText: {
      color: colors.white,
      ...TYPOGRAPHY.body,
      fontWeight: "600",
    },
    header: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: SPACING.lg,
    },
    title: { ...TYPOGRAPHY.h2, color: colors.textPrimary },
    sectionCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.md,
      ...SHADOW,
    },
    sectionHeader: {
      flexDirection: "row",
      alignItems: "flex-start",
      marginBottom: SPACING.md,
    },
    sectionIconContainer: {
      width: 48,
      height: 48,
      borderRadius: RADIUS.md,
      backgroundColor: `${colors.primary}15`,
      justifyContent: "center",
      alignItems: "center",
      marginRight: SPACING.md,
    },
    sectionTitleContainer: { flex: 1 },
    sectionTitle: {
      ...TYPOGRAPHY.body,
      fontWeight: "600",
      color: colors.textPrimary,
      marginBottom: SPACING.xs,
    },
    sectionSubtitle: { ...TYPOGRAPHY.caption, color: colors.textSecondary },
    addressDisplay: {
      backgroundColor: `${colors.primary}08`,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.md,
      borderLeftWidth: 3,
      borderLeftColor: colors.primary,
    },
    addressText: { color: colors.textPrimary, lineHeight: 20 },
    editButtonSmall: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.xs,
    },
    editButtonText: { color: colors.primary, fontWeight: "600", fontSize: 13 },
    restaurantLabel: {
      paddingVertical: SPACING.xs,
      paddingHorizontal: SPACING.sm,
      backgroundColor: `${colors.primary}10`,
      borderRadius: RADIUS.sm,
      alignSelf: "flex-start",
      marginBottom: SPACING.sm,
    },
    restaurantLabelText: {
      color: colors.primary,
      fontWeight: "700",
      fontSize: 12,
    },
    orderItem: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: SPACING.sm,
    },
    itemInfo: { flex: 1 },
    itemName: { color: colors.textPrimary, fontWeight: "500" },
    itemQuantity: { color: colors.textSecondary, fontSize: 12 },
    itemPrice: { color: colors.textPrimary, fontWeight: "600" },
    paymentDisplay: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.md,
      backgroundColor: `${colors.primary}08`,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      marginBottom: SPACING.md,
    },
    paymentName: { color: colors.textPrimary, fontWeight: "600" },
    paymentDetails: { color: colors.textSecondary, fontSize: 12 },
    promoInputContainer: {
      flexDirection: "row",
      gap: SPACING.sm,
      marginBottom: SPACING.sm,
    },
    promoInput: {
      flex: 1,
      backgroundColor: colors.inputBg,
      borderRadius: RADIUS.md,
      paddingHorizontal: SPACING.md,
      height: 48,
      borderWidth: 1,
      borderColor: colors.border,
      color: colors.textPrimary,
    },
    promoApplyBtn: {
      backgroundColor: colors.primary,
      borderRadius: RADIUS.md,
      paddingHorizontal: SPACING.lg,
      justifyContent: "center",
      alignItems: "center",
    },
    promoApplyText: { color: colors.white, fontWeight: "700" },
    promoSuccess: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.xs,
      marginBottom: SPACING.sm,
    },
    promoSuccessText: { color: "#4CAF50", fontWeight: "600", fontSize: 13 },
    promoHint: { fontSize: 12, color: colors.textMuted },
    specialInstructionsInput: {
      backgroundColor: colors.inputBg,
      borderRadius: RADIUS.md,
      padding: SPACING.md,
      height: 100,
      borderWidth: 1,
      borderColor: colors.border,
      color: colors.textPrimary,
    },
    priceCard: {
      backgroundColor: colors.card,
      borderRadius: RADIUS.md,
      padding: SPACING.lg,
      marginBottom: SPACING.lg,
      ...SHADOW,
    },
    priceSectionTitle: {
      fontSize: 18,
      fontWeight: "700",
      color: colors.textPrimary,
      marginBottom: SPACING.md,
    },
    priceRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      marginBottom: SPACING.sm,
    },
    priceLabel: { color: colors.textSecondary },
    priceValue: { color: colors.textPrimary, fontWeight: "600" },
    priceDivider: {
      height: 1,
      backgroundColor: colors.border,
      marginVertical: SPACING.md,
    },
    totalLabel: { fontSize: 18, fontWeight: "700", color: colors.textPrimary },
    totalPrice: { fontSize: 20, fontWeight: "800", color: colors.primary },
    placeOrderBtn: {
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      gap: SPACING.md,
      backgroundColor: colors.primary,
      paddingVertical: SPACING.lg,
      borderRadius: RADIUS.md,
      marginBottom: SPACING.xl,
      ...SHADOW,
    },
    placeOrderBtnDisabled: { opacity: 0.7 },
    placeOrderText: { color: colors.white, fontSize: 18, fontWeight: "700" },
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "flex-end",
    },
    modalContent: {
      backgroundColor: colors.card,
      borderTopLeftRadius: RADIUS.lg,
      borderTopRightRadius: RADIUS.lg,
      padding: SPACING.lg,
      maxHeight: "80%",
    },
    modalHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: SPACING.lg,
    },
    modalTitle: { fontSize: 18, fontWeight: "700", color: colors.textPrimary },
    addressOption: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      padding: SPACING.md,
      borderRadius: RADIUS.md,
      marginBottom: SPACING.sm,
      borderWidth: 1,
      borderColor: colors.border,
    },
    addressOptionSelected: {
      borderColor: colors.primary,
      backgroundColor: `${colors.primary}08`,
    },
    addressOptionType: {
      fontWeight: "700",
      color: colors.textPrimary,
      marginBottom: 4,
    },
    addressOptionText: { color: colors.textSecondary, fontSize: 13 },
    addNewAddressBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.sm,
      paddingVertical: SPACING.md,
      justifyContent: "center",
    },
    addNewAddressText: { color: colors.primary, fontWeight: "600" },
    paymentOption: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.md,
      padding: SPACING.md,
      borderRadius: RADIUS.md,
      marginBottom: SPACING.sm,
      borderWidth: 1,
      borderColor: colors.border,
    },
    paymentOptionSelected: {
      borderColor: colors.primary,
      backgroundColor: `${colors.primary}08`,
    },
    paymentOptionIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: `${colors.primary}15`,
      justifyContent: "center",
      alignItems: "center",
    },
    paymentOptionName: { fontWeight: "600", color: colors.textPrimary },
    paymentOptionDetails: { color: colors.textSecondary, fontSize: 12 },
    addNewPaymentBtn: {
      flexDirection: "row",
      alignItems: "center",
      gap: SPACING.sm,
      paddingVertical: SPACING.md,
      justifyContent: "center",
    },
    addNewPaymentText: { color: colors.primary, fontWeight: "600" },
  }),
);

export default function CheckoutScreen() {
  const styles = useStyles();
  const colors = useAppColors();
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const { initPaymentSheet, presentPaymentSheet } = useStripe();

  // Cart Data
  const [carts, setCarts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);

  // Selected Options
  const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(
    null,
  );

  // Modals
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Addresses
  const [addresses] = useState<Address[]>([
    {
      id: "1",
      type: "Home",
      address: "Flat 203, Green Apartments, Hyderabad",
      isDefault: true,
    },
    {
      id: "2",
      type: "Work",
      address: "123 Tech Park, Madhapur, Hyderabad",
      isDefault: false,
    },
  ]);

  // Payment Methods
  const [payments] = useState<PaymentMethod[]>([
    {
      id: "1",
      type: "card",
      name: "Visa Card",
      details: "•••• 4242",
      isDefault: true,
    },
    {
      id: "2",
      type: "upi",
      name: "Google Pay",
      details: "user@upi",
      isDefault: false,
    },
    {
      id: "3",
      type: "wallet",
      name: "Wallet",
      details: "₹5,000 available",
      isDefault: false,
    },
  ]);

  // Promo Code
  const [promoCode, setPromoCode] = useState("");
  const [promoDiscount, setPromoDiscount] = useState(0);

  // Special Instructions
  const [specialInstructions, setSpecialInstructions] = useState("");

  // Load cart data
  useEffect(() => {
    loadCartData();
    setSelectedAddress(addresses[0]);
    setSelectedPayment(payments[0]);
  }, []);

  const loadCartData = async () => {
    try {
      setLoading(true);
      const response = await getCart();
      if (response?.data?.cart && Array.isArray(response.data.cart)) {
        setCarts(response.data.cart);
      }
    } catch (error) {
      console.error("Failed to load cart:", error);
      Alert.alert("Error", "Failed to load cart data");
    } finally {
      setLoading(false);
    }
  };

  const subtotal = carts.reduce(
    (total, cart) => total + (cart.subtotal || 0),
    0,
  );
  const deliveryFee = carts.reduce(
    (total, cart) => total + (cart.deliveryFee || 0),
    0,
  );
  const tax = carts.reduce((total, cart) => total + (cart.tax || 0), 0);
  const grandTotal = subtotal + deliveryFee + tax - promoDiscount;

  const handleApplyPromo = () => {
    const code = promoCode.toUpperCase();
    if (code === "SAVE10") setPromoDiscount(Math.round(subtotal * 0.1));
    else if (code === "SAVE20") setPromoDiscount(Math.round(subtotal * 0.2));
    setPromoCode("");
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddress || !selectedPayment) {
      Alert.alert("Error", "Please select delivery address and payment method");
      return;
    }

    setPlacing(true);
    try {
      if (!user?.user?.id) {
        Alert.alert("Error", "User not authenticated.");
        setPlacing(false);
        return;
      }

      const items = carts.flatMap((cart) =>
        cart.items.map((item: any) => ({
          menuItemId: item.menuItemId._id,
          restaurantId: cart.restaurantId._id,
          quantity: item.quantity,
          price: item.price,
          subtotal: item.price * item.quantity,
        })),
      );

      const orderData = {
        userId: user.user.id,
        items,
        subtotal,
        tax,
        deliveryFee,
        discount: promoDiscount,
        total: grandTotal,
        paymentMethod: {
          name: selectedPayment.name,
          type: selectedPayment.type,
        },
        deliveryAddress: {
          address: selectedAddress.address,
          type: selectedAddress.type,
          street: selectedAddress.address,
          city: "Hyderabad",
          state: "Telangana",
          zipCode: "500000",
          country: "India",
          coordinates: { latitude: 17.385, longitude: 78.4867 },
        },
        deliveryTime: { estimatedTime: 35 },
        specialInstructions,
      };

      const response = await apiClient.post("/orders/create", orderData);
      if (response.data?.success || response.status === 201) {
        const order = response.data.order;
        const orderId = order._id || response.data.orderId;

        // Step 2: Create Payment Intent
        const intentResponse = await apiClient.post("/payments/create-intent", {
          orderId,
        });

        const { clientSecret } = intentResponse.data;

        // Step 3: Initialize Payment Sheet
        const { error: initError } = await initPaymentSheet({
          merchantDisplayName: "FoodDelivery App",
          paymentIntentClientSecret: clientSecret,
          returnURL: "firstapp://stripe-redirect",
          defaultBillingDetails: {
            name: user.user.name,
            email: user.user.email,
          },
          appearance: {
            colors: {
              primary: colors.primary,
              background: colors.card,
              componentBackground: colors.background,
              componentDivider: colors.border,
              primaryText: colors.textPrimary,
              secondaryText: colors.textSecondary,
              placeholderText: colors.textMuted,
              icon: colors.primary,
              error: colors.error,
            },
            shapes: {
              borderRadius: RADIUS.md,
            },
          },
        });

        if (initError) {
          Alert.alert("Error", initError.message);
          setPlacing(false);
          return;
        }

        // Step 4: Present Payment Sheet
        const { error: paymentError } = await presentPaymentSheet();

        if (paymentError) {
          console.log("paymentError", paymentError);
          if (paymentError.code === "Canceled") {
            // User cancelled payment
            Alert.alert("Payment Cancelled", "Your order is pending payment.");
          } else {
            Alert.alert("Payment Error", paymentError.message);
          }
          setPlacing(false);
          return;
        }

        // Step 5: Update Payment Status on Backend
        await apiClient.put(`/orders/${orderId}/payment-status`, {
          paymentStatus: "Completed",
        });

        // Step 6: Clear Cart and Navigate
        await apiClient.delete("/cart");
        navigation.replace("OrderSuccessScreen", {
          orderId,
          total: grandTotal,
        });
      }
    } catch (error: any) {
      Alert.alert(
        "Error",
        error?.response?.data?.message || "Failed to place order.",
      );
    } finally {
      setPlacing(false);
    }
  };

  if (loading) {
    return (
      <Screen>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Loading checkout...</Text>
        </View>
      </Screen>
    );
  }

  if (carts.length === 0) {
    return (
      <Screen>
        <View style={styles.emptyContainer}>
          <Ionicons name="cart-outline" size={64} color={colors.textMuted} />
          <Text style={styles.emptyText}>Your cart is empty</Text>
          <TouchableOpacity
            style={styles.continueButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.continueButtonText}>Back to Cart</Text>
          </TouchableOpacity>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Ionicons
                name="arrow-back"
                size={24}
                color={colors.textPrimary}
              />
            </TouchableOpacity>
            <Text style={styles.title}>Order Review</Text>
            <View style={{ width: 24 }} />
          </View>

          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIconContainer}>
                <Ionicons name="location" size={24} color={colors.primary} />
              </View>
              <View style={styles.sectionTitleContainer}>
                <Text style={styles.sectionTitle}>Delivery Address</Text>
                <Text style={styles.sectionSubtitle}>
                  {selectedAddress?.type}
                </Text>
              </View>
            </View>
            <View style={styles.addressDisplay}>
              <Text style={styles.addressText}>{selectedAddress?.address}</Text>
            </View>
            <TouchableOpacity
              style={styles.editButtonSmall}
              onPress={() => setShowAddressModal(true)}
            >
              <Ionicons name="pencil" size={16} color={colors.primary} />
              <Text style={styles.editButtonText}>Change Address</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIconContainer}>
                <Ionicons name="cart" size={24} color={colors.primary} />
              </View>
              <View style={styles.sectionTitleContainer}>
                <Text style={styles.sectionTitle}>Order Items</Text>
                <Text style={styles.sectionSubtitle}>
                  {carts.reduce(
                    (sum, cart) => sum + (cart.items?.length || 0),
                    0,
                  )}{" "}
                  items
                </Text>
              </View>
            </View>
            {carts.map((cart) => (
              <View key={cart._id}>
                <View style={styles.restaurantLabel}>
                  <Text style={styles.restaurantLabelText}>
                    {cart.restaurantId?.name}
                  </Text>
                </View>
                {cart.items?.map((item: any) => (
                  <View key={item._id} style={styles.orderItem}>
                    <View style={styles.itemInfo}>
                      <Text style={styles.itemName} numberOfLines={1}>
                        {item.menuItemId?.name}
                      </Text>
                      <Text style={styles.itemQuantity}>
                        Qty: {item.quantity}
                      </Text>
                    </View>
                    <Text style={styles.itemPrice}>
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </Text>
                  </View>
                ))}
              </View>
            ))}
          </View>

          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIconContainer}>
                <Ionicons name="card" size={24} color={colors.primary} />
              </View>
              <View style={styles.sectionTitleContainer}>
                <Text style={styles.sectionTitle}>Payment Method</Text>
                <Text style={styles.sectionSubtitle}>
                  {selectedPayment?.name}
                </Text>
              </View>
            </View>
            <View style={styles.paymentDisplay}>
              <Ionicons
                name={
                  selectedPayment?.type === "card"
                    ? "card-outline"
                    : selectedPayment?.type === "upi"
                      ? "phone-portrait-outline"
                      : "wallet-outline"
                }
                size={20}
                color={colors.primary}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.paymentName}>{selectedPayment?.name}</Text>
                <Text style={styles.paymentDetails}>
                  {selectedPayment?.details}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              style={styles.editButtonSmall}
              onPress={() => setShowPaymentModal(true)}
            >
              <Ionicons name="pencil" size={16} color={colors.primary} />
              <Text style={styles.editButtonText}>Change Payment</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIconContainer}>
                <Ionicons name="gift" size={24} color={colors.primary} />
              </View>
              <View style={styles.sectionTitleContainer}>
                <Text style={styles.sectionTitle}>Promo Code</Text>
                <Text style={styles.sectionSubtitle}>Save more</Text>
              </View>
            </View>
            <View style={styles.promoInputContainer}>
              <TextInput
                style={styles.promoInput}
                placeholder="Enter promo code"
                placeholderTextColor={colors.textSecondary}
                value={promoCode}
                onChangeText={setPromoCode}
              />
              <TouchableOpacity
                style={styles.promoApplyBtn}
                onPress={handleApplyPromo}
              >
                <Text style={styles.promoApplyText}>Apply</Text>
              </TouchableOpacity>
            </View>
            {promoDiscount > 0 && (
              <View style={styles.promoSuccess}>
                <Ionicons name="checkmark-circle" size={18} color="#4CAF50" />
                <Text style={styles.promoSuccessText}>
                  ₹{promoDiscount} discount applied!
                </Text>
              </View>
            )}
            <Text style={styles.promoHint}>
              Try: SAVE10 (10% off) or SAVE20 (20% off)
            </Text>
          </View>

          <View style={styles.sectionCard}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIconContainer}>
                <Ionicons
                  name="document-text"
                  size={24}
                  color={colors.primary}
                />
              </View>
              <View style={styles.sectionTitleContainer}>
                <Text style={styles.sectionTitle}>Special Instructions</Text>
                <Text style={styles.sectionSubtitle}>Optional</Text>
              </View>
            </View>
            <TextInput
              style={styles.specialInstructionsInput}
              placeholder="Add any special instructions"
              placeholderTextColor={colors.textSecondary}
              value={specialInstructions}
              onChangeText={setSpecialInstructions}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          <View style={styles.priceCard}>
            <Text style={styles.priceSectionTitle}>Price Summary</Text>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Subtotal</Text>
              <Text style={styles.priceValue}>₹{subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Delivery Fee</Text>
              <Text style={styles.priceValue}>₹{deliveryFee.toFixed(2)}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Taxes & Charges</Text>
              <Text style={styles.priceValue}>₹{tax.toFixed(2)}</Text>
            </View>
            {promoDiscount > 0 && (
              <View style={styles.priceRow}>
                <Text style={[styles.priceLabel, { color: "#4CAF50" }]}>
                  Discount
                </Text>
                <Text style={[styles.priceValue, { color: "#4CAF50" }]}>
                  -₹{promoDiscount.toFixed(2)}
                </Text>
              </View>
            )}
            <View style={styles.priceDivider} />
            <View style={styles.priceRow}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalPrice}>₹{grandTotal.toFixed(2)}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={[
              styles.placeOrderBtn,
              placing && styles.placeOrderBtnDisabled,
            ]}
            onPress={handlePlaceOrder}
            disabled={placing}
            activeOpacity={0.8}
          >
            {placing ? (
              <>
                <ActivityIndicator color={colors.white} size="small" />
                <Text style={styles.placeOrderText}>Placing Order...</Text>
              </>
            ) : (
              <>
                <Text style={styles.placeOrderText}>Place Order</Text>
                <Ionicons name="arrow-forward" size={20} color={colors.white} />
              </>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal
        visible={showAddressModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowAddressModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Delivery Address</Text>
              <TouchableOpacity onPress={() => setShowAddressModal(false)}>
                <Ionicons name="close" size={24} color={colors.textPrimary} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={addresses}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.addressOption,
                    selectedAddress?.id === item.id &&
                      styles.addressOptionSelected,
                  ]}
                  onPress={() => {
                    setSelectedAddress(item);
                    setShowAddressModal(false);
                  }}
                >
                  <View>
                    <Text style={styles.addressOptionType}>{item.type}</Text>
                    <Text style={styles.addressOptionText}>{item.address}</Text>
                  </View>
                  {selectedAddress?.id === item.id && (
                    <Ionicons
                      name="checkmark-circle"
                      size={24}
                      color={colors.primary}
                    />
                  )}
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={styles.addNewAddressBtn}
              onPress={() => Alert.alert("Add Address", "Coming soon!")}
            >
              <Ionicons name="add" size={20} color={colors.primary} />
              <Text style={styles.addNewAddressText}>Add New Address</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      <Modal
        visible={showPaymentModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowPaymentModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Payment Method</Text>
              <TouchableOpacity onPress={() => setShowPaymentModal(false)}>
                <Ionicons name="close" size={24} color={colors.textPrimary} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={payments}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.paymentOption,
                    selectedPayment?.id === item.id &&
                      styles.paymentOptionSelected,
                  ]}
                  onPress={() => {
                    setSelectedPayment(item);
                    setShowPaymentModal(false);
                  }}
                >
                  <View style={styles.paymentOptionIcon}>
                    <Ionicons
                      name={
                        item.type === "card"
                          ? "card-outline"
                          : item.type === "upi"
                            ? "phone-portrait-outline"
                            : "wallet-outline"
                      }
                      size={20}
                      color={colors.primary}
                    />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.paymentOptionName}>{item.name}</Text>
                    <Text style={styles.paymentOptionDetails}>
                      {item.details}
                    </Text>
                  </View>
                  {selectedPayment?.id === item.id && (
                    <Ionicons
                      name="checkmark-circle"
                      size={24}
                      color={colors.primary}
                    />
                  )}
                </TouchableOpacity>
              )}
            />
            <TouchableOpacity
              style={styles.addNewPaymentBtn}
              onPress={() => Alert.alert("Add Payment", "Coming soon!")}
            >
              <Ionicons name="add" size={20} color={colors.primary} />
              <Text style={styles.addNewPaymentText}>
                Add New Payment Method
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}
