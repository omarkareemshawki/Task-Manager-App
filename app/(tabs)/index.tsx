import { useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

type Task = {
  id: string;
  text: string;
  completed: boolean;
};

export default function TaskManagerScreen() {
  const [taskText, setTaskText] = useState<string>('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [deletedTasks, setDeletedTasks] = useState<Task[]>([]);

  const addTask = () => {
    if (taskText.trim() === '') return;

    const newTask: Task = {
      id: Date.now().toString(),
      text: taskText,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setTaskText('');
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    const taskToDelete = tasks.find(task => task.id === id);
    if (!taskToDelete) return;

    // Move task to deletedTasks
    setDeletedTasks([taskToDelete, ...deletedTasks]);
    setTasks(tasks.filter(task => task.id !== id));
  };

  const undoDelete = (id: string) => {
    const taskToRestore = deletedTasks.find(task => task.id === id);
    if (!taskToRestore) return;

    setTasks([taskToRestore, ...tasks]);
    setDeletedTasks(deletedTasks.filter(task => task.id !== id));
  };

  const renderTask = ({ item }: { item: Task }) => (
    <TouchableOpacity 
      style={styles.taskItem}
      onPress={() => toggleTask(item.id)}
      activeOpacity={0.7}
    >
      <Text
        style={[
          styles.taskText,
          item.completed && styles.completedTask,
        ]}
      >
        {item.text} {item.completed ? '(completed)' : ''}
      </Text>

      <TouchableOpacity 
        onPress={() => deleteTask(item.id)}
        onPressIn={(e) => e.stopPropagation()}
      >
        <Text style={styles.deleteText}>✕</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderDeletedTask = ({ item }: { item: Task }) => (
    <View style={[styles.taskItem, styles.deletedTaskItem]}>
      <Text style={styles.deletedTaskText}>{item.text} (deleted)</Text>
      <TouchableOpacity onPress={() => undoDelete(item.id)}>
        <Text style={styles.undoText}>Undo</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Task Manager</Text>

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter a task..."
          value={taskText}
          onChangeText={setTaskText}
          style={styles.input}
        />

        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={renderTask}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No tasks added yet</Text>
        }
      />

      {deletedTasks.length > 0 && (
        <>
          <Text style={styles.deletedTitle}>Deleted Tasks</Text>
          <FlatList
            data={deletedTasks}
            keyExtractor={(item) => item.id}
            renderItem={renderDeletedTask}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f2f2f2',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  addButton: {
    marginLeft: 10,
    backgroundColor: '#007AFF',
    paddingHorizontal: 18,
    justifyContent: 'center',
    borderRadius: 6,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  taskItem: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  taskText: {
    fontSize: 16,
  },
  completedTask: {
    color: 'green',
    fontWeight: 'bold',
  },
  deleteText: {
    color: 'red',
    fontSize: 18,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: 'gray',
  },
  deletedTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  deletedTaskItem: {
    backgroundColor: '#ffe6e6',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deletedTaskText: {
    color: 'red',
    fontSize: 16,
  },
  undoText: {
    color: 'blue',
    fontWeight: 'bold',
    marginLeft: 10,
  },
});
