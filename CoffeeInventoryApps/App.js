import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

const DEFAULT_ITEMS = [
  { id: '1', name: 'Arabica Beans (1kg)', category: 'Ingredients', qty: 5, unit: 'bag' },
  { id: '2', name: 'Espresso Cups (8oz)', category: 'Coffee Containers', qty: 120, unit: 'pcs' },
  { id: '3', name: 'Paper Cups 12oz', category: 'Disposable Containers', qty: 300, unit: 'pcs' },
  { id: '4', name: 'Stainless Spoons', category: 'Utensils', qty: 40, unit: 'pcs' },
  { id: '5', name: 'Milk (liters)', category: 'Ingredients', qty: 10, unit: 'L' },
];

const CATEGORIES = ['All', 'Ingredients', 'Coffee Containers', 'Disposable Containers', 'Utensils'];

export default function App() {
  // ---------------------- App States ----------------------
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [users, setUsers] = useState([]);
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [registerUsername, setRegisterUsername] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  const [items, setItems] = useState(DEFAULT_ITEMS);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [formVisible, setFormVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Ingredients');
  const [qty, setQty] = useState('0');
  const [unit, setUnit] = useState('pcs');

  // ---------------------- User Functions ----------------------
  function loginUser() {
    const user = users.find(u => u.username === loginUsername && u.password === loginPassword);
    if (user) {
      setIsLoggedIn(true);
      setLoginUsername('');
      setLoginPassword('');
    } else {
      Alert.alert('Error', 'Invalid username or password.');
    }
  }

  function registerUser() {
    if (!registerUsername || !registerPassword) {
      return Alert.alert('Error', 'Please enter username and password.');
    }
    if (users.find(u => u.username === registerUsername)) {
      return Alert.alert('Error', 'Username already exists.');
    }
    setUsers(prev => [...prev, { username: registerUsername, password: registerPassword }]);
    Alert.alert('Success', 'Registration complete!');
    setRegisterUsername('');
    setRegisterPassword('');
    setShowRegister(false); // go back to login
  }

  function logoutUser() {
    setIsLoggedIn(false);
  }

  // ---------------------- Inventory Form Functions ----------------------
  function openAddForm() {
    setEditingItem(null);
    setName('');
    setCategory('Ingredients');
    setQty('0');
    setUnit('pcs');
    setFormVisible(true);
  }

  function openEditForm(item) {
    setEditingItem(item);
    setName(item.name);
    setCategory(item.category);
    setQty(String(item.qty));
    setUnit(item.unit || 'pcs');
    setFormVisible(true);
  }

  function closeForm() {
    setFormVisible(false);
  }

  function handleQtyChange(val) {
    let num = parseInt(val, 10);
    if (isNaN(num) || num < 0) num = 0;
    if (num > 9999) num = 9999;
    setQty(String(num));
  }

  function handleSave() {
    const newItem = {
      id: editingItem ? editingItem.id : String(Date.now()),
      name: name.trim(),
      category,
      qty: Number(qty),
      unit: unit.trim() || 'pcs',
    };

    if (editingItem) {
      setItems(prev => prev.map(i => (i.id === newItem.id ? newItem : i)));
    } else {
      setItems(prev => [newItem, ...prev]);
    }
    setFormVisible(false);
  }

  function handleDelete(item) {
    Alert.alert('Delete item', `Delete "${item.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => setItems(prev => prev.filter(i => i.id !== item.id)) },
    ]);
  }

  function filteredItems() {
    return items
      .filter(i => (filter === 'All' ? true : i.category === filter))
      .filter(i => i.name.toLowerCase().includes(query.toLowerCase()));
  }

  function itemRowStyle(qty) {
    if (qty === 0) return [styles.itemRow, { backgroundColor: '#fdd' }];
    if (qty <= 10) return [styles.itemRow, { backgroundColor: '#fee' }];
    return styles.itemRow;
  }

  // ---------------------- Render Login/Register Screen ----------------------
  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.loginContainer}>
        <View style={styles.loginBox}>
          {!showRegister ? (
            <>
              <Text style={styles.loginTitle}>Login</Text>

              <Text style={styles.label}>Username</Text>
              <TextInput
                placeholder="Enter username"
                value={loginUsername}
                onChangeText={setLoginUsername}
                style={styles.loginInput}
              />

              <Text style={styles.label}>Password</Text>
              <TextInput
                placeholder="Enter password"
                value={loginPassword}
                onChangeText={setLoginPassword}
                secureTextEntry
                style={styles.loginInput}
              />

              <View style={styles.rowBetween}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity
                    style={styles.checkbox}
                    onPress={() => setRememberMe(prev => !prev)}
                  >
                    {rememberMe && <View style={styles.checkedBox} />}
                  </TouchableOpacity>
                  <Text>Remember me</Text>
                </View>
                <TouchableOpacity>
                  <Text style={styles.linkText}>Forgot password?</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.loginBtn} onPress={loginUser}>
                <Text style={styles.loginBtnText}>Login</Text>
              </TouchableOpacity>

              <View style={styles.rowCenter}>
                <Text>Don't have an account? </Text>
                <TouchableOpacity onPress={() => setShowRegister(true)}>
                  <Text style={styles.linkText}>Register here</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <>
              <Text style={styles.loginTitle}>Register</Text>

              <Text style={styles.label}>Username</Text>
              <TextInput
                placeholder="Enter username"
                value={registerUsername}
                onChangeText={setRegisterUsername}
                style={styles.loginInput}
              />

              <Text style={styles.label}>Password</Text>
              <TextInput
                placeholder="Enter password"
                value={registerPassword}
                onChangeText={setRegisterPassword}
                secureTextEntry
                style={styles.loginInput}
              />

              <TouchableOpacity style={styles.loginBtn} onPress={registerUser}>
                <Text style={styles.loginBtnText}>Register</Text>
              </TouchableOpacity>

              <View style={styles.rowCenter}>
                <Text>Already have an account? </Text>
                <TouchableOpacity onPress={() => setShowRegister(false)}>
                  <Text style={styles.linkText}>Login here</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </SafeAreaView>
    );
  }

  // ---------------------- Render Main App ----------------------
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Coffee Shop Inventory</Text>
        <TouchableOpacity style={styles.addBtn} onPress={openAddForm}>
          <Text style={styles.addBtnText}>+ Add</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.addBtn, { marginLeft: 8, backgroundColor: '#c33' }]}
          onPress={logoutUser}
        >
          <Text style={styles.addBtnText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.controls}>
        <TextInput
          placeholder="Search items..."
          value={query}
          onChangeText={setQuery}
          style={styles.searchInput}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: 6 }}
        >
          {CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[styles.catBtn, filter === cat && styles.catBtnActive]}
              onPress={() => setFilter(cat)}
            >
              <Text style={[styles.catText, filter === cat && styles.catTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={{ padding: 12, paddingBottom: 120 }}>
        {filteredItems().length === 0 ? (
          <Text style={styles.empty}>No items match.</Text>
        ) : (
          filteredItems().map(item => (
            <View key={item.id} style={itemRowStyle(item.qty)}>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemMeta}>
                  {item.category} • {item.qty} {item.unit}
                </Text>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity style={styles.rowBtn} onPress={() => openEditForm(item)}>
                  <Text>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.deleteBtn} onPress={() => handleDelete(item)}>
                  <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        {formVisible && (
          <View style={styles.formCard}>
            <Text style={styles.formTitle}>{editingItem ? 'Edit Item' : 'Add Item'}</Text>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="e.g. Colombian Beans (500g)"
            />
            <Text style={styles.label}>Category</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingVertical: 6 }}>
              {CATEGORIES.slice(1).map(cat => (
                <TouchableOpacity
                  key={cat}
                  style={[styles.smallBtn, category === cat && styles.smallBtnActive]}
                  onPress={() => setCategory(cat)}
                >
                  <Text style={[styles.smallBtnText, category === cat && styles.smallBtnTextActive]}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            <Text style={styles.label}>Quantity</Text>
            <TextInput
              style={styles.input}
              value={qty}
              onChangeText={handleQtyChange}
              keyboardType="numeric"
            />
            <Text style={styles.label}>Unit (optional)</Text>
            <TextInput
              style={styles.input}
              value={unit}
              onChangeText={setUnit}
              placeholder="pcs / kg / L"
            />
            <View style={{ flexDirection: 'row', marginTop: 12 }}>
              <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
                <Text style={styles.saveBtnText}>{editingItem ? 'Save' : 'Add'}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.cancelBtn} onPress={closeForm}>
                <Text>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// ---------------------- Styles ----------------------
const styles = StyleSheet.create({
  // Login/Registration Styles
  loginContainer: { flex: 1, justifyContent: 'center', backgroundColor: '#fff', paddingHorizontal: 24 },
  loginBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
  },
  loginTitle: { fontSize: 28, fontWeight: '700', marginBottom: 24, textAlign: 'center' },
  loginInput: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 16 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  rowCenter: { flexDirection: 'row', justifyContent: 'center', marginTop: 12 },
  loginBtn: { backgroundColor: '#000', padding: 14, borderRadius: 8, alignItems: 'center', marginBottom: 12 },
  loginBtnText: { color: '#fff', fontWeight: '600' },
  linkText: { color: '#007bff' },
  checkbox: { width: 20, height: 20, borderWidth: 1, borderColor: '#ddd', marginRight: 8, borderRadius: 4, justifyContent: 'center', alignItems: 'center' },
  checkedBox: { width: 12, height: 12, backgroundColor: '#000', borderRadius: 2 },

  // Inventory App Styles
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderColor: '#eee' },
  title: { fontSize: 20, fontWeight: '700' },
  addBtn: { backgroundColor: '#222', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  addBtnText: { color: '#fff', fontWeight: '600' },
  controls: { padding: 12 },
  searchInput: { borderWidth: 1, borderColor: '#ddd', padding: 8, borderRadius: 8 },
  catBtn: { paddingVertical: 6, paddingHorizontal: 10, borderRadius: 20, borderWidth: 1, borderColor: '#ddd', marginRight: 6, marginTop: 6 },
  catBtnActive: { backgroundColor: '#222', borderColor: '#222' },
  catText: { fontSize: 12 },
  catTextActive: { color: '#fff' },
  itemRow: { flexDirection: 'row', padding: 12, borderBottomWidth: 1, borderColor: '#f1f1f1', alignItems: 'center' },
  itemName: { fontSize: 16, fontWeight: '600' },
  itemMeta: { fontSize: 12, color: '#666', marginTop: 4 },
  rowBtn: { padding: 8, backgroundColor: '#f3f3f3', borderRadius: 8, marginRight: 8 },
  deleteBtn: { padding: 8, backgroundColor: '#fee', borderRadius: 8 },
  deleteText: { color: '#c33' },
  empty: { textAlign: 'center', marginTop: 40, color: '#666' },
  formCard: { marginTop: 16, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#eee', backgroundColor: '#fafafa' },
  formTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  label: { fontSize: 13, marginTop: 10, marginBottom: 6, color: '#444' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 10, marginBottom: 10 },
  smallBtn: { paddingVertical: 6, paddingHorizontal: 8, borderRadius: 16, borderWidth: 1, borderColor: '#ddd', marginRight: 8, marginTop: 6 },
  smallBtnActive: { backgroundColor: '#222', borderColor: '#222' },
  smallBtnText: { fontSize: 12 },
  smallBtnTextActive: { color: '#fff' },
  saveBtn: { marginTop: 0, backgroundColor: '#222', padding: 12, borderRadius: 10, alignItems: 'center', marginRight: 8 },
  saveBtnText: { color: '#fff', fontWeight: '600' },
  cancelBtn: { padding: 12, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
});
