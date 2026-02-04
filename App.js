import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Keyboard, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import TaskItem from './components/TaskItem'; // 1. Import the new component

export default function App() {
  const [task, setTask] = useState('');
  const [priority, setPriority] = useState('Low'); // 'Low', 'Medium', 'High'
  const [taskItems, setTaskItems] = useState([]);

  // Load data on mount
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem('items');
        if (jsonValue != null) {
          setTaskItems(JSON.parse(jsonValue));
        }
      } catch (e) {
        console.error("Failed to load tasks", e);
      }
    };
    loadTasks();
  }, []);

  // Save data on change
  useEffect(() => {
    const saveTasks = async () => {
      try {
        const jsonValue = JSON.stringify(taskItems);
        await AsyncStorage.setItem('items', jsonValue);
      } catch (e) {
        console.error("Failed to save tasks", e);
      }
    };
    saveTasks();
  }, [taskItems]);

  const handleAddTask = () => {
    if (!task) return;
    setTaskItems([...taskItems, { text: task, completed: false, priority: priority }]);
    setTask('');
    setPriority('Low'); // Reset priority
    Keyboard.dismiss();
  }

  const togglePrioritySelection = () => {
    if (priority === 'Low') setPriority('Medium');
    else if (priority === 'Medium') setPriority('High');
    else setPriority('Low');
  }

  const completeTask = (index) => {
    let itemsCopy = taskItems.filter((item, i) => i !== index);
    setTaskItems(itemsCopy);
  }

  const toggleTask = (index) => {
    let itemsCopy = [...taskItems];
    itemsCopy[index].completed = !itemsCopy[index].completed;
    setTaskItems(itemsCopy);
  }

  return (
    <View style={styles.container}>
      <View style={styles.itemsWrapper}>
        <Text style={styles.title}>TaskMate</Text>
        <FlatList
          data={taskItems}
          renderItem={({ item, index }) => (
            <TaskItem
              text={item.text}
              isCompleted={item.completed}
              priority={item.priority}
              onDelete={() => completeTask(index)}
              onToggle={() => toggleTask(index)}
            />
          )}
          keyExtractor={(item, index) => index.toString()}
          ListEmptyComponent={() => (
            <View style={styles.emptyStateContainer}>
              <Text style={styles.emptyStateText}>No tasks yet? Add one to get started!</Text>
            </View>
          )}
        />

      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.writeTaskWrapper}
      >
        <View style={styles.inputWrapper}>
          <TouchableOpacity onPress={togglePrioritySelection}>
            <View style={[styles.prioritySelector,
            priority === 'Low' ? styles.low :
              priority === 'Medium' ? styles.medium : styles.high
            ]}></View>
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder={'Write a task'}
            value={task}
            onChangeText={text => setTask(text)}
          />

          {/* 4. The Button */}
          <TouchableOpacity onPress={handleAddTask}>
            <View style={styles.addWrapper}>
              <Text style={styles.addText}>+</Text>
            </View>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EAED',
  },
  itemsWrapper: {
    paddingTop: 80,
    paddingHorizontal: 20,
    flex: 1, // Let this grow
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  writeTaskWrapper: {
    position: 'absolute',
    bottom: 60,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  inputWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 20,
  },
  input: {
    paddingVertical: 15,
    paddingHorizontal: 15,
    backgroundColor: '#FFF',
    borderRadius: 60,
    borderColor: '#C0C0C0',
    borderWidth: 1,
    width: 250,
  },
  addWrapper: {
    width: 60,
    height: 60,
    backgroundColor: '#FFF',
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#C0C0C0',
    borderWidth: 1,
  },
  addText: {
    fontSize: 30, // Big "+" sign
    color: '#55BCF6', // Nice blue color
  },
  prioritySelector: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#C0C0C0',
  },
  low: { backgroundColor: '#55BCF6' },
  medium: { backgroundColor: '#FFC069' },
  high: { backgroundColor: '#FF8A8A' },
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 50,
  },
  emptyStateText: {
    fontSize: 16,
    color: '#C0C0C0',
  },
});
