import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { clearAccessToken, getCurrentUser } from "@/features/auth/services/authService";

type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  image: string;
  rating: string;
  stock: string;
};

const PRODUCTS: Product[] = [
  { id: "1", name: "Fresh Tomatoes", category: "Vegetables", price: 18, unit: "per basket", image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=700", rating: "4.8", stock: "In stock" },
  { id: "2", name: "Ripe Avocado", category: "Fruits", price: 12, unit: "per piece", image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=700", rating: "4.9", stock: "In stock" },
  { id: "3", name: "Sweet Corn", category: "Grains", price: 25, unit: "per bag", image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=700", rating: "4.7", stock: "In stock" },
  { id: "4", name: "Fresh Carrots", category: "Vegetables", price: 15, unit: "per bundle", image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?w=700", rating: "4.6", stock: "In stock" },
  { id: "5", name: "Red Apples", category: "Fruits", price: 20, unit: "per pack", image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=700", rating: "4.8", stock: "In stock" },
  { id: "6", name: "Farm Eggs", category: "Dairy & Eggs", price: 30, unit: "per crate", image: "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=700", rating: "4.9", stock: "In stock" },
];

type CartLine = { product: Product; quantity: number };
type Page = "home" | "wishlist" | "cart" | "messages" | "profile" | "product" | "checkout" | "orders" | "tracking";

const money = (amount: number) => `GH₵ ${amount.toFixed(2)}`;

export function ShopScreen() {
  const router = useRouter();
  const [page, setPage] = useState<Page>("home");
  const [activeTab, setActiveTab] = useState("Home");
  const [selected, setSelected] = useState<Product>(PRODUCTS[0]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartLine[]>([
    { product: PRODUCTS[1], quantity: 2 },
    { product: PRODUCTS[5], quantity: 1 },
  ]);
  const [wishlist, setWishlist] = useState<string[]>(["2", "5"]);
  const currentUser = getCurrentUser();
  const username = currentUser?.username?.trim() || "User";
  const userInitial = username.charAt(0).toUpperCase();

  const categories = ["All", "Vegetables", "Fruits", "Grains", "Dairy & Eggs"];
  const filteredProducts = useMemo(() => PRODUCTS.filter((item) =>
    (category === "All" || item.category === category) &&
    item.name.toLowerCase().includes(search.toLowerCase())
  ), [category, search]);

  const totalItems = cart.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  const goTab = (tab: string, target: Page) => {
    setActiveTab(tab);
    setPage(target);
  };

  const addToCart = (product: Product) => {
    setCart((current) => {
      const found = current.find((line) => line.product.id === product.id);
      return found
        ? current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { product, quantity: 1 }];
    });
    Alert.alert("Added to cart", `${product.name} has been added to your cart.`);
  };

  const changeQuantity = (id: string, amount: number) => {
    setCart((current) => current
      .map((line) => line.product.id === id ? { ...line, quantity: line.quantity + amount } : line)
      .filter((line) => line.quantity > 0));
  };

  const toggleWishlist = (id: string) => {
    setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const openProduct = (product: Product) => {
    setSelected(product);
    setPage("product");
  };

  const logout = () => {
    Alert.alert("Log out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log out", style: "destructive", onPress: () => {
        clearAccessToken();
        router.replace("/login");
      } },
    ]);
  };

  const Header = ({ title, back = false }: { title: string; back?: boolean }) => (
    <View style={styles.header}>
      {back ? (
        <TouchableOpacity style={styles.iconButton} onPress={() => setPage("home")}>
          <Ionicons name="arrow-back" size={22} color="#173D2D" />
        </TouchableOpacity>
      ) : (
        <View>
          <Text style={styles.brandSmall}>Farm<Text style={styles.brandAccent}>2</Text>Table</Text>
          <Text style={styles.headerSubtitle}>Fresh from the farm</Text>
        </View>
      )}
      <Text style={styles.headerTitle}>{title}</Text>
      <TouchableOpacity style={styles.iconButton} onPress={() => goTab("Cart", "cart")}>
        <Ionicons name="bag-handle-outline" size={22} color="#173D2D" />
        {totalItems > 0 && <View style={styles.countBadge}><Text style={styles.countText}>{totalItems}</Text></View>}
      </TouchableOpacity>
    </View>
  );

  const ProductCard = ({ product }: { product: Product }) => (
    <TouchableOpacity style={styles.productCard} activeOpacity={0.88} onPress={() => openProduct(product)}>
      <View style={styles.productImageWrap}>
        <Image source={{ uri: product.image }} style={styles.productImage} />
        <TouchableOpacity style={styles.heartButton} onPress={() => toggleWishlist(product.id)}>
          <Ionicons name={wishlist.includes(product.id) ? "heart" : "heart-outline"} size={19} color={wishlist.includes(product.id) ? "#E45D5D" : "#315B46"} />
        </TouchableOpacity>
      </View>
      <View style={styles.productInfo}>
        <Text style={styles.productCategory}>{product.category}</Text>
        <Text style={styles.productName} numberOfLines={1}>{product.name}</Text>
        <View style={styles.productBottom}>
          <View><Text style={styles.price}>{money(product.price)}</Text><Text style={styles.unit}>{product.unit}</Text></View>
          <TouchableOpacity style={styles.addButton} onPress={() => addToCart(product)}>
            <Ionicons name="add" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const BottomNav = () => {
    const items = [
      { label: "Home", icon: "home-outline", page: "home" as Page },
      { label: "Wishlist", icon: "heart-outline", page: "wishlist" as Page },
      { label: "Cart", icon: "cart-outline", page: "cart" as Page },
      { label: "Messages", icon: "chatbubble-ellipses-outline", page: "messages" as Page },
      { label: "Profile", icon: "person-outline", page: "profile" as Page },
    ];
    return (
      <View style={styles.bottomNav}>
        {items.map((item) => (
          <TouchableOpacity key={item.label} style={styles.navItem} onPress={() => goTab(item.label, item.page)}>
            <View>
              <Ionicons name={item.icon as any} size={22} color={activeTab === item.label ? "#087B4D" : "#82958A"} />
              {item.label === "Cart" && totalItems > 0 && <View style={styles.navBadge} />}
            </View>
            <Text style={[styles.navLabel, activeTab === item.label && styles.navLabelActive]}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const renderHome = () => (
    <>
      <View style={styles.hero}>
        <View style={styles.heroCopy}>
          <Text style={styles.heroEyebrow}>FRESH PICKS, EVERY DAY</Text>
          <Text style={styles.heroTitle}>Fresh farm{ "\n" }products.</Text>
          <Text style={styles.heroText}>Good food starts with good farms. Shop fresh produce directly from local farmers.</Text>
          <TouchableOpacity style={styles.heroButton} onPress={() => setCategory("All")}>
            <Text style={styles.heroButtonText}>Shop products</Text><Ionicons name="arrow-forward" size={16} color="#087B4D" />
          </TouchableOpacity>
        </View>
        <Image source={{ uri: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=900" }} style={styles.heroImage} />
      </View>
      <View style={styles.searchBox}>
        <Ionicons name="search" size={19} color="#779184" />
        <TextInput value={search} onChangeText={setSearch} placeholder="Search for fresh products..." placeholderTextColor="#94A79C" style={styles.searchInput} />
        <Ionicons name="options-outline" size={20} color="#527E6D" />
      </View>
      <View style={styles.sectionHeading}>
        <View><Text style={styles.sectionTitle}>Shop by category</Text><Text style={styles.sectionSub}>Find what you need</Text></View>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryList}>
        {categories.map((item, index) => (
          <TouchableOpacity key={item} onPress={() => setCategory(item)} style={[styles.categoryChip, category === item && styles.categoryChipActive]}>
            <Ionicons name={(["grid-outline", "leaf-outline", "nutrition-outline", "flower-outline", "egg-outline"] as const)[index]} size={17} color={category === item ? "#FFFFFF" : "#47745D"} />
            <Text style={[styles.categoryText, category === item && styles.categoryTextActive]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <View style={styles.sectionHeading}>
        <View><Text style={styles.sectionTitle}>Fresh farm products</Text><Text style={styles.sectionSub}>Picked for your table</Text></View>
        <TouchableOpacity onPress={() => setCategory("All")}><Text style={styles.seeAll}>See all</Text></TouchableOpacity>
      </View>
      <View style={styles.productGrid}>{filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</View>
      <View style={styles.deliveryStrip}><Ionicons name="car-outline" size={22} color="#087B4D" /><View style={{ flex: 1 }}><Text style={styles.deliveryTitle}>Farm to your doorstep</Text><Text style={styles.deliveryText}>Convenient delivery from trusted local farmers.</Text></View><Ionicons name="chevron-forward" size={18} color="#087B4D" /></View>
    </>
  );

  const renderProduct = () => (
    <>
      <Image source={{ uri: selected.image }} style={styles.detailImage} />
      <View style={styles.detailBody}>
        <View style={styles.rowBetween}><Text style={styles.productCategory}>{selected.category}</Text><View style={styles.rating}><Ionicons name="star" size={15} color="#E8A63B" /><Text style={styles.ratingText}>{selected.rating} · 128 reviews</Text></View></View>
        <Text style={styles.detailTitle}>{selected.name}</Text>
        <Text style={styles.detailPrice}>{money(selected.price)} <Text style={styles.detailUnit}>/ {selected.unit}</Text></Text>
        <Text style={styles.detailDescription}>Freshly harvested and carefully selected from local farms. Quality produce delivered straight to your home while it's at its best.</Text>
        <View style={styles.stockRow}><Ionicons name="checkmark-circle" size={17} color="#148454" /><Text style={styles.stockText}>{selected.stock} · Freshly harvested</Text></View>
        <Text style={styles.sectionTitle}>Why you'll love it</Text>
        <View style={styles.benefitRow}><Ionicons name="leaf-outline" size={20} color="#087B4D" /><Text style={styles.benefitText}>Fresh produce sourced from local farmers</Text></View>
        <View style={styles.benefitRow}><Ionicons name="shield-checkmark-outline" size={20} color="#087B4D" /><Text style={styles.benefitText}>Quality checked before dispatch</Text></View>
        <TouchableOpacity style={styles.primaryButton} onPress={() => addToCart(selected)}><Ionicons name="cart-outline" size={19} color="#FFFFFF" /><Text style={styles.primaryButtonText}>Add to cart</Text></TouchableOpacity>
      </View>
    </>
  );

  const renderCart = () => (
    <View style={styles.pagePadding}>
      {cart.length === 0 ? <EmptyState title="Your cart is empty" subtitle="Explore fresh products and add your favourites." icon="cart-outline" /> : <>
        {cart.map((line) => <View key={line.product.id} style={styles.cartLine}>
          <Image source={{ uri: line.product.image }} style={styles.cartImage} />
          <View style={{ flex: 1 }}><Text style={styles.productName}>{line.product.name}</Text><Text style={styles.price}>{money(line.product.price)}</Text><Text style={styles.unit}>{line.product.unit}</Text></View>
          <View style={styles.quantityControl}><TouchableOpacity onPress={() => changeQuantity(line.product.id, -1)}><Ionicons name="remove-circle-outline" size={23} color="#087B4D" /></TouchableOpacity><Text style={styles.quantity}>{line.quantity}</Text><TouchableOpacity onPress={() => changeQuantity(line.product.id, 1)}><Ionicons name="add-circle" size={23} color="#087B4D" /></TouchableOpacity></View>
        </View>)}
        <View style={styles.summaryCard}><View style={styles.rowBetween}><Text style={styles.summaryLabel}>Subtotal</Text><Text style={styles.summaryValue}>{money(subtotal)}</Text></View><View style={styles.rowBetween}><Text style={styles.summaryLabel}>Delivery fee</Text><Text style={styles.summaryValue}>{money(8)}</Text></View><View style={styles.summaryDivider} /><View style={styles.rowBetween}><Text style={styles.totalLabel}>Total amount</Text><Text style={styles.totalValue}>{money(subtotal + 8)}</Text></View></View>
        <TouchableOpacity style={styles.primaryButton} onPress={() => setPage("checkout")}><Text style={styles.primaryButtonText}>Proceed to checkout</Text><Ionicons name="arrow-forward" size={18} color="#FFFFFF" /></TouchableOpacity>
      </>}
    </View>
  );

  const renderCheckout = () => (
    <View style={styles.pagePadding}>
      <Text style={styles.sectionTitle}>Delivery address</Text>
      <View style={styles.addressCard}><View style={styles.addressIcon}><Ionicons name="home-outline" size={20} color="#087B4D" /></View><View style={{ flex: 1 }}><Text style={styles.productName}>Home</Text><Text style={styles.unit}>24 Garden Street, East Legon, Accra</Text></View><Ionicons name="radio-button-on" size={20} color="#087B4D" /></View>
      <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Payment method</Text>
      <View style={styles.addressCard}><View style={styles.addressIcon}><Ionicons name="wallet-outline" size={20} color="#087B4D" /></View><View style={{ flex: 1 }}><Text style={styles.productName}>Mobile Money</Text><Text style={styles.unit}>•••• •••• 2048</Text></View><Ionicons name="radio-button-on" size={20} color="#087B4D" /></View>
      <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Order summary</Text>
      <View style={styles.summaryCard}><View style={styles.rowBetween}><Text style={styles.summaryLabel}>Items ({totalItems})</Text><Text style={styles.summaryValue}>{money(subtotal)}</Text></View><View style={styles.rowBetween}><Text style={styles.summaryLabel}>Delivery fee</Text><Text style={styles.summaryValue}>{money(8)}</Text></View><View style={styles.summaryDivider} /><View style={styles.rowBetween}><Text style={styles.totalLabel}>Total</Text><Text style={styles.totalValue}>{money(subtotal + 8)}</Text></View></View>
      <TouchableOpacity style={styles.primaryButton} onPress={() => { setCart([]); setPage("orders"); setActiveTab("Profile"); Alert.alert("Order placed", "Your demo order has been placed successfully."); }}><Text style={styles.primaryButtonText}>Place order</Text><Ionicons name="checkmark-circle-outline" size={19} color="#FFFFFF" /></TouchableOpacity>
      <Text style={styles.demoNote}>Demo checkout · No real payment will be processed.</Text>
    </View>
  );

  const renderWishlist = () => {
    const saved = PRODUCTS.filter((item) => wishlist.includes(item.id));
    return <View style={styles.pagePadding}>{saved.length ? <View style={styles.productGrid}>{saved.map((item) => <ProductCard key={item.id} product={item} />)}</View> : <EmptyState title="No saved products yet" subtitle="Tap the heart on a product to save it here." icon="heart-outline" />}</View>;
  };

  const renderOrders = () => (
    <View style={styles.pagePadding}>
      <View style={styles.orderSuccess}><Ionicons name="checkmark-circle" size={42} color="#168653" /><Text style={styles.orderSuccessTitle}>Order received</Text><Text style={styles.orderSuccessText}>Your order #FT-2048 is being prepared by the farm.</Text></View>
      <View style={styles.orderCard}><View style={styles.rowBetween}><Text style={styles.productName}>Order #FT-2048</Text><Text style={styles.orderStatus}>Processing</Text></View><Text style={styles.unit}>Placed today · {money(subtotal + 8)}</Text><View style={styles.summaryDivider} /><View style={styles.timelineItem}><View style={styles.timelineDotActive} /><View><Text style={styles.productName}>Order placed</Text><Text style={styles.unit}>We've received your order.</Text></View></View><View style={styles.timelineItem}><View style={styles.timelineDotActive} /><View><Text style={styles.productName}>Confirmed</Text><Text style={styles.unit}>The farm has confirmed your items.</Text></View></View><View style={styles.timelineItem}><View style={styles.timelineDot} /><View><Text style={styles.productName}>Out for delivery</Text><Text style={styles.unit}>We'll notify you when it is on the way.</Text></View></View><TouchableOpacity style={styles.primaryButton} onPress={() => setPage("tracking")}><Ionicons name="navigate-outline" size={19} color="#FFFFFF" /><Text style={styles.primaryButtonText}>Track order</Text></TouchableOpacity></View>
    </View>
  );

  const renderTracking = () => (
    <View style={styles.pagePadding}><View style={styles.mapPlaceholder}><Ionicons name="map-outline" size={62} color="#6E9A80" /><View style={styles.mapPin}><Ionicons name="location" size={26} color="#E47C42" /></View><Text style={styles.mapLabel}>Delivery route preview</Text></View><View style={styles.orderCard}><Text style={styles.sectionTitle}>Your delivery</Text><Text style={styles.detailTitle}>Robert Appiah</Text><Text style={styles.unit}>Delivery partner · Demo tracking</Text><View style={styles.summaryDivider} /><View style={styles.benefitRow}><Ionicons name="time-outline" size={20} color="#087B4D" /><Text style={styles.benefitText}>Estimated arrival: 35–45 minutes</Text></View><View style={styles.benefitRow}><Ionicons name="call-outline" size={20} color="#087B4D" /><Text style={styles.benefitText}>Contact delivery partner</Text></View></View></View>
  );

  const renderMessages = () => (
    <View style={styles.pagePadding}>
      {[
        { name: "Farm2Table Support", text: "Hello! How can we help with your order?", time: "10:30 AM", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200" },
        { name: "Green Valley Farm", text: "Your fresh produce is ready for dispatch.", time: "Yesterday", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=200" },
        { name: "Delivery Updates", text: "Your order has been confirmed.", time: "Yesterday", image: "https://images.unsplash.com/photo-1604719312566-8912e9c8a213?w=200" },
      ].map((chat) => <TouchableOpacity key={chat.name} style={styles.messageRow}><Image source={{ uri: chat.image }} style={styles.avatar} /><View style={{ flex: 1 }}><View style={styles.rowBetween}><Text style={styles.productName}>{chat.name}</Text><Text style={styles.unit}>{chat.time}</Text></View><Text style={styles.unit} numberOfLines={1}>{chat.text}</Text></View><View style={styles.unreadDot} /></TouchableOpacity>)}
      <Text style={styles.demoNote}>Sample conversations for the interface preview.</Text>
    </View>
  );

  const renderProfile = () => (
    <View style={styles.pagePadding}>
      <View style={styles.profileCard}>
        <View style={styles.profileAvatar}>
          <Text style={styles.profileInitial}>{userInitial}</Text>
        </View>
        <Text style={styles.detailTitle}>{username}</Text>
        <Text style={styles.unit}>{currentUser?.email || "Email unavailable"}</Text>
        <View style={styles.memberPill}>
          <Ionicons name="leaf" size={13} color="#087B4D" />
          <Text style={styles.memberText}>Farm2Table customer</Text>
        </View>
      </View>
      {[
        { label: "My orders", icon: "receipt-outline", action: () => setPage("orders") },
        { label: "Delivery addresses", icon: "location-outline", action: () => Alert.alert("Addresses", "Your saved home address is shown at checkout.") },
        { label: "Payment methods", icon: "card-outline", action: () => Alert.alert("Payment methods", "Mobile Money ending in 2048 is your demo payment method.") },
        { label: "Help & support", icon: "help-circle-outline", action: () => goTab("Messages", "messages") },
      ].map((item) => <TouchableOpacity key={item.label} style={styles.profileMenu} onPress={item.action}><Ionicons name={item.icon as any} size={21} color="#47745D" /><Text style={styles.profileMenuText}>{item.label}</Text><Ionicons name="chevron-forward" size={18} color="#9AAC9F" /></TouchableOpacity>)}
      <TouchableOpacity style={styles.logoutButton} onPress={logout}><Ionicons name="log-out-outline" size={20} color="#C84F4F" /><Text style={styles.logoutText}>Log out</Text></TouchableOpacity>
    </View>
  );

  const titles: Record<Page, string> = { home: "Discover", wishlist: "My Wishlist", cart: "My Cart", messages: "Messages", profile: "My Profile", product: "Product details", checkout: "Checkout", orders: "My Orders", tracking: "Live tracking" };
  const backPages: Page[] = ["product", "checkout", "tracking"];
  const content = page === "home" ? renderHome()
    : page === "product" ? renderProduct()
    : page === "cart" ? renderCart()
    : page === "checkout" ? renderCheckout()
    : page === "wishlist" ? renderWishlist()
    : page === "orders" ? renderOrders()
    : page === "tracking" ? renderTracking()
    : page === "messages" ? renderMessages()
    : renderProfile();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F8F5" />
      <Header title={titles[page]} back={backPages.includes(page)} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {content}
      </ScrollView>
      {!backPages.includes(page) && <BottomNav />}
    </SafeAreaView>
  );
}

function EmptyState({ title, subtitle, icon }: { title: string; subtitle: string; icon: keyof typeof Ionicons.glyphMap }) {
  return <View style={styles.emptyState}><View style={styles.emptyIcon}><Ionicons name={icon} size={34} color="#6C927C" /></View><Text style={styles.sectionTitle}>{title}</Text><Text style={styles.emptyText}>{subtitle}</Text></View>;
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F5F8F5" },
  scrollContent: { paddingBottom: 24 },
  header: { minHeight: 64, paddingHorizontal: 20, paddingVertical: 10, flexDirection: "row", alignItems: "center", justifyContent: "space-between", backgroundColor: "#F5F8F5" },
  brandSmall: { fontSize: 19, fontWeight: "900", color: "#087B4D", letterSpacing: -0.7 },
  brandAccent: { color: "#E6A53D" },
  headerSubtitle: { fontSize: 10, color: "#789184", marginTop: 1 },
  headerTitle: { fontSize: 15, fontWeight: "700", color: "#244A36", position: "absolute", left: 0, right: 0, textAlign: "center" },
  iconButton: { width: 40, height: 40, borderRadius: 14, backgroundColor: "#EAF1EB", alignItems: "center", justifyContent: "center", zIndex: 2 },
  countBadge: { position: "absolute", right: -3, top: -3, width: 17, height: 17, borderRadius: 9, backgroundColor: "#E5A33B", alignItems: "center", justifyContent: "center" },
  countText: { color: "#FFFFFF", fontSize: 9, fontWeight: "800" },
  hero: { marginHorizontal: 18, marginTop: 10, borderRadius: 22, backgroundColor: "#DCEDE0", minHeight: 205, overflow: "hidden", flexDirection: "row" },
  heroCopy: { flex: 1.1, padding: 18, justifyContent: "center", zIndex: 1 },
  heroEyebrow: { color: "#43845F", fontSize: 8, fontWeight: "900", letterSpacing: 1.2, marginBottom: 8 },
  heroTitle: { color: "#174C32", fontSize: 27, lineHeight: 29, fontWeight: "900", letterSpacing: -1 },
  heroText: { color: "#587A65", fontSize: 10, lineHeight: 15, marginTop: 8, maxWidth: 180 },
  heroButton: { flexDirection: "row", alignItems: "center", gap: 7, alignSelf: "flex-start", backgroundColor: "#FFFFFF", paddingHorizontal: 12, paddingVertical: 9, borderRadius: 20, marginTop: 13 },
  heroButtonText: { color: "#087B4D", fontWeight: "800", fontSize: 10 },
  heroImage: { width: "46%", height: "100%", position: "absolute", right: 0, bottom: 0 },
  searchBox: { marginHorizontal: 18, marginTop: 18, height: 48, borderRadius: 15, backgroundColor: "#FFFFFF", flexDirection: "row", alignItems: "center", paddingHorizontal: 14, gap: 10, borderWidth: 1, borderColor: "#E6EEE8" },
  searchInput: { flex: 1, color: "#244A36", fontSize: 12 },
  sectionHeading: { marginHorizontal: 20, marginTop: 23, marginBottom: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sectionTitle: { color: "#1E4933", fontSize: 16, fontWeight: "800" },
  sectionSub: { color: "#8A9E91", fontSize: 10, marginTop: 3 },
  seeAll: { color: "#087B4D", fontSize: 11, fontWeight: "800" },
  categoryList: { paddingHorizontal: 18, gap: 8 },
  categoryChip: { flexDirection: "row", alignItems: "center", gap: 6, borderRadius: 22, backgroundColor: "#E8F0E9", paddingHorizontal: 13, paddingVertical: 10 },
  categoryChipActive: { backgroundColor: "#087B4D" },
  categoryText: { color: "#52745E", fontSize: 10, fontWeight: "700" },
  categoryTextActive: { color: "#FFFFFF" },
  productGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", paddingHorizontal: 18, rowGap: 13 },
  productCard: { width: "48.2%", backgroundColor: "#FFFFFF", borderRadius: 17, overflow: "hidden", borderWidth: 1, borderColor: "#E9EFEA" },
  productImageWrap: { height: 125, backgroundColor: "#E7EFE8" },
  productImage: { width: "100%", height: "100%" },
  heartButton: { position: "absolute", top: 9, right: 9, width: 30, height: 30, borderRadius: 15, backgroundColor: "#FFFFFFE8", alignItems: "center", justifyContent: "center" },
  productInfo: { padding: 11 },
  productCategory: { color: "#7D9A86", fontSize: 9, fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.5 },
  productName: { color: "#244A36", fontSize: 12, fontWeight: "800", marginTop: 4 },
  productBottom: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 10 },
  price: { color: "#087B4D", fontSize: 12, fontWeight: "900" },
  unit: { color: "#92A197", fontSize: 9, marginTop: 3 },
  addButton: { width: 30, height: 30, borderRadius: 10, backgroundColor: "#087B4D", alignItems: "center", justifyContent: "center" },
  deliveryStrip: { marginHorizontal: 18, marginTop: 20, borderRadius: 16, backgroundColor: "#E7F0E8", padding: 15, flexDirection: "row", alignItems: "center", gap: 12 },
  deliveryTitle: { color: "#28583C", fontSize: 11, fontWeight: "800" },
  deliveryText: { color: "#7D9484", fontSize: 9, marginTop: 3 },
  bottomNav: { minHeight: 66, backgroundColor: "#FFFFFF", borderTopWidth: 1, borderTopColor: "#E9EFEA", flexDirection: "row", justifyContent: "space-around", alignItems: "center", paddingBottom: 3 },
  navItem: { alignItems: "center", justifyContent: "center", gap: 4, minWidth: 55 },
  navLabel: { fontSize: 9, color: "#91A197", fontWeight: "600" },
  navLabelActive: { color: "#087B4D", fontWeight: "900" },
  navBadge: { position: "absolute", width: 7, height: 7, borderRadius: 4, backgroundColor: "#E7A33D", right: -2, top: 0 },
  pagePadding: { paddingHorizontal: 18, paddingTop: 12, paddingBottom: 30 },
  detailImage: { width: "100%", height: 285, backgroundColor: "#E4EEE5" },
  detailBody: { padding: 20, backgroundColor: "#FFFFFF", borderTopLeftRadius: 23, borderTopRightRadius: 23, marginTop: -20 },
  rowBetween: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  rating: { flexDirection: "row", alignItems: "center", gap: 4 },
  ratingText: { color: "#84988A", fontSize: 10 },
  detailTitle: { color: "#1D4932", fontSize: 23, fontWeight: "900", marginTop: 8 },
  detailPrice: { color: "#087B4D", fontSize: 19, fontWeight: "900", marginTop: 8 },
  detailUnit: { color: "#8B9D91", fontSize: 11, fontWeight: "500" },
  detailDescription: { color: "#71877A", fontSize: 12, lineHeight: 19, marginTop: 13 },
  stockRow: { flexDirection: "row", alignItems: "center", gap: 7, marginVertical: 17 },
  stockText: { color: "#37805A", fontSize: 11, fontWeight: "700" },
  benefitRow: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 12 },
  benefitText: { color: "#607B6A", fontSize: 11 },
  primaryButton: { backgroundColor: "#087B4D", minHeight: 50, borderRadius: 14, marginTop: 22, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 9 },
  primaryButtonText: { color: "#FFFFFF", fontSize: 12, fontWeight: "900" },
  cartLine: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 16, padding: 11, marginBottom: 11, gap: 11, borderWidth: 1, borderColor: "#EAF0EB" },
  cartImage: { width: 67, height: 67, borderRadius: 12, backgroundColor: "#E8F0E9" },
  quantityControl: { flexDirection: "row", alignItems: "center", gap: 7 },
  quantity: { color: "#28543A", fontSize: 12, fontWeight: "800" },
  summaryCard: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 16, marginTop: 17, borderWidth: 1, borderColor: "#EAF0EB", gap: 13 },
  summaryLabel: { color: "#819388", fontSize: 11 },
  summaryValue: { color: "#355B43", fontSize: 11, fontWeight: "700" },
  summaryDivider: { height: 1, backgroundColor: "#EAF0EB", marginVertical: 5 },
  totalLabel: { color: "#244A36", fontSize: 12, fontWeight: "800" },
  totalValue: { color: "#087B4D", fontSize: 15, fontWeight: "900" },
  addressCard: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: "#FFFFFF", borderRadius: 15, padding: 14, marginTop: 12, borderWidth: 1, borderColor: "#EAF0EB" },
  addressIcon: { width: 39, height: 39, borderRadius: 12, backgroundColor: "#E8F1E9", alignItems: "center", justifyContent: "center" },
  demoNote: { color: "#98A79D", textAlign: "center", fontSize: 9, marginTop: 15 },
  orderSuccess: { alignItems: "center", backgroundColor: "#E6F2E8", borderRadius: 18, padding: 22, marginBottom: 15 },
  orderSuccessTitle: { color: "#1C5937", fontSize: 17, fontWeight: "900", marginTop: 8 },
  orderSuccessText: { color: "#6D8A77", fontSize: 10, textAlign: "center", marginTop: 5 },
  orderCard: { backgroundColor: "#FFFFFF", borderRadius: 17, padding: 16, borderWidth: 1, borderColor: "#EAF0EB" },
  orderStatus: { color: "#B27A24", backgroundColor: "#FFF2D8", borderRadius: 12, overflow: "hidden", paddingHorizontal: 10, paddingVertical: 5, fontSize: 9, fontWeight: "800" },
  timelineItem: { flexDirection: "row", alignItems: "flex-start", gap: 12, marginVertical: 9 },
  timelineDotActive: { width: 12, height: 12, borderRadius: 6, backgroundColor: "#148653", marginTop: 3 },
  timelineDot: { width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: "#B7C7BC", marginTop: 3 },
  mapPlaceholder: { height: 280, borderRadius: 19, backgroundColor: "#E5EEE6", alignItems: "center", justifyContent: "center", overflow: "hidden", position: "relative" },
  mapPin: { position: "absolute", top: 83, right: "35%" },
  mapLabel: { color: "#62806B", fontSize: 11, fontWeight: "700", marginTop: 12 },
  messageRow: { flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: "#FFFFFF", padding: 13, borderRadius: 15, marginBottom: 10 },
  avatar: { width: 46, height: 46, borderRadius: 23 },
  unreadDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#168653" },
  profileCard: { alignItems: "center", backgroundColor: "#FFFFFF", padding: 22, borderRadius: 18, marginBottom: 16 },
  profileAvatar: { width: 78, height: 78, borderRadius: 39, marginBottom: 9, backgroundColor: "#DCEDE0", alignItems: "center", justifyContent: "center" },
  profileInitial: { color: "#087B4D", fontSize: 32, fontWeight: "900" },
  memberPill: { flexDirection: "row", alignItems: "center", gap: 5, backgroundColor: "#E8F2E9", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 15, marginTop: 10 },
  memberText: { color: "#43815A", fontSize: 9, fontWeight: "800" },
  profileMenu: { flexDirection: "row", alignItems: "center", gap: 13, backgroundColor: "#FFFFFF", padding: 16, borderRadius: 14, marginBottom: 9 },
  profileMenuText: { flex: 1, color: "#355B43", fontSize: 12, fontWeight: "700" },
  logoutButton: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, padding: 15, marginTop: 9, borderRadius: 14, backgroundColor: "#FCEEEE" },
  logoutText: { color: "#C84F4F", fontSize: 12, fontWeight: "800" },
  emptyState: { alignItems: "center", paddingVertical: 70, paddingHorizontal: 20 },
  emptyIcon: { width: 75, height: 75, borderRadius: 38, backgroundColor: "#E5EFE6", alignItems: "center", justifyContent: "center", marginBottom: 16 },
  emptyText: { color: "#8A9D90", fontSize: 11, textAlign: "center", marginTop: 7, lineHeight: 17 },
});
