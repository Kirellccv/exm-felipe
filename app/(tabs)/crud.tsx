// Archivo eliminado: la funcionalidad CRUD ahora está en la pantalla principal.


import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';


export default function CrudScreen() {
  const [items, setItems] = useState<string[]>([]);
  const [input, setInput] = useState<string>('');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const addItem = () => {
    if (input.trim() === '') return;
    setItems([...items, input]);
    setInput('');
  };

  const startEdit = (index: number) => {
    setEditingIndex(index);
    setInput(items[index]);
  };

  const saveEdit = () => {
    if (input.trim() === '' || editingIndex === null) return;
    const updated = [...items];
    updated[editingIndex] = input;
    setItems(updated);
    setEditingIndex(null);
    setInput('');
  };

  const deleteItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
    if (editingIndex === index) {
      setEditingIndex(null);
      setInput('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CRUD Pinki</Text>
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Escribe algo..."
          value={input}
          onChangeText={setInput}
        />
        <TouchableOpacity
          style={styles.button}
          onPress={editingIndex === null ? addItem : saveEdit}
        >
          <Text style={styles.buttonText}>{editingIndex === null ? 'Agregar' : 'Guardar'}</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={items}
        keyExtractor={(_, i) => i.toString()}
        renderItem={({ item, index }) => (
          <View style={styles.itemRow}>
            <Text style={styles.itemText}>{item}</Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => startEdit(index)}>
                <Text style={styles.edit}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteItem(index)}>
                <Text style={styles.delete}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffe4f7',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e75480',
    marginBottom: 20,
    textAlign: 'center',
  },
  inputRow: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#e75480',
    borderRadius: 8,
    padding: 10,
    backgroundColor: '#fff0fa',
    marginRight: 10,
    color: '#e75480',
  },
  button: {
    backgroundColor: '#e75480',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff0fa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e75480',
  },
  itemText: {
    flex: 1,
    color: '#e75480',
    fontSize: 18,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  edit: {
    color: '#c2185b',
    marginRight: 10,
    fontWeight: 'bold',
  },
  delete: {
    color: '#e75480',
    fontWeight: 'bold',
  },
});
