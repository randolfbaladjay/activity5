import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, ActivityIndicator, StyleSheet } from 'react-native';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export default function App() {
  const [users, setUsers] = useState([]); // fetched data
    const [loading, setLoading] = useState(true); // loading status
      const [error, setError] = useState(null); // error message
      const [searchQuery, setSearchQuery] = useState('');

        useEffect(() => {
            // The effect callback can't be async itself, so define an async function inside it
                const fetchUsers = async () => {
                      try {
                              const response = await fetch(API_URL); // GET is the default method

                                      // fetch() doesn't throw on HTTP errors such as 404 or 500, so check manually
                                              if (!response.ok) {
                                                        throw new Error(`HTTP error: ${response.status}`);
                                                                }

                                                                        const data = await response.json();
                                                                                setUsers(data);
                                                                                      } catch (err) {
                                                                                              setError(err.message);
                                                                                                    } finally {
                                                                                                            setLoading(false); // runs on both success and failure
                                                                                                                  }
                                                                                                                      };

                                                                                                                          fetchUsers();
                                                                                                                            }, []); // empty array: run once when the component mounts

                                                                                                                              if (loading) {
                                                                                                                                  return (
                                                                                                                                        <View style={styles.center}>
                                                                                                                                                <ActivityIndicator size="large" color="#2563eb" />
                                                                                                                                                      </View>
                                                                                                                                                          );
                                                                                                                                                            }

                                                                                                                                                              if (error) {
                                                                                                                                                                  return (
                                                                                                                                                                        <View style={styles.center}>
                                                                                                                                                                                <Text style={styles.statusText}>Something went wrong: {error}</Text>
                                                                                                                                                                                      </View>
                                                                                                                                                                                          );
                                                                                                                                                                                            }

                                                                                                                                                                                            const filteredUsers = users.filter((user) =>
                                                                                                                                                                                                user.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
                                                                                                                                                                                            );

                                                                                                                                                                                              return (
                                                                                                                                                                                                  <View style={styles.container}>
                                                                                                                                                                                                        <Text style={styles.title}>User List</Text>
                                                                                                                                                                                                      <TextInput
                                                                                                                                                                                                          style={styles.searchInput}
                                                                                                                                                                                                          placeholder="Search users by name"
                                                                                                                                                                                                          value={searchQuery}
                                                                                                                                                                                                          onChangeText={setSearchQuery}
                                                                                                                                                                                                          autoCapitalize="none"
                                                                                                                                                                                                      />
                                                                                                                                                                                                              <FlatList
                                                                                                                                                                                                                    data={filteredUsers}
                                                                                                                                                                                                                              keyExtractor={(item) => item.id.toString()}
                                                                                                                                                                                                                                      renderItem={({ item, index }) => (
                                                                                                                                                                                                                                                <View style={[styles.item, index % 2 === 1 && styles.alternateItem]}>
                                                                                                                                                                                                                                                            <Text style={styles.name}>{item.name}</Text>
                                                                                                                                                                                                                                                                                                                                        <Text style={styles.email}>{item.email}</Text>
                                                                                                                                                                                                                                                                                                <Text style={styles.company}>{item.company.name}</Text>
                                                                                                                                                                                                                                                                                              </View>
                                                                                                                                                                                                                                                                                                      )}
                                                                                                                                                                                                                                                                                                            />
                                                                                                                                                                                                                                                                                                                </View>
                                                                                                                                                                                                                                                                                                                  );
                                                                                                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                                                                                                  const styles = StyleSheet.create({
                                                                                                                                                                                                                                                                                                                    container: { flex: 1, paddingTop: 60, paddingHorizontal: 16, backgroundColor: '#f3f4f6' },
                                                                                                                                                                                                                                                                                                                     searchInput: { backgroundColor: '#fff', borderColor: '#d1d5db', borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 12 },
                                                                                                                                                                                                                                                                                                                      center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16, backgroundColor: '#eff6ff' },
                                                                                                                                                                                                                                                                                                                         email: { color: '#6b7280' },
                                                                                                                                                                                                                                                                                                                         company: { color: '#2563eb' },
                                                                                                                                                                                                                                                                                                                        title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12, color: '#2563eb', textAlign: 'center' },
                                                                                                                                                                                                                                                                                                                          item: { backgroundColor: '#fff', borderRadius: 8, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
                                                                                                                                                                                                                                                                                                                          alternateItem: { backgroundColor: '#eff6ff' },
                                                                                                                                                                                                                                                                                                                            name: { fontSize: 16, fontWeight: 'bold', color: 'blue' },
                                                                                                                                                                                                                                                                                                                              statusText: { color: 'blue' },
                                                                                                                                                                                                                                                                                                                              });
