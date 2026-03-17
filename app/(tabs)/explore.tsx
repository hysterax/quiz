import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { QuizItem, useQuiz } from "../quiz-context";

export default function QuizSettingsScreen() {
  const {
    quizItems,
    timerMinutes,
    setTimerMinutes,
    addQuizItem,
    editQuizItem,
    deleteQuizItem,
  } = useQuiz();

  const [modalVisible, setModalVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<QuizItem | null>(null);

  const [question, setQuestion] = useState("");
  const [option1, setOption1] = useState("");
  const [option2, setOption2] = useState("");
  const [option3, setOption3] = useState("");
  const [option4, setOption4] = useState("");
  const [correctAnswer, setCorrectAnswer] = useState("");
  const [timerInput, setTimerInput] = useState(String(timerMinutes));

  const resetForm = () => {
    setQuestion("");
    setOption1("");
    setOption2("");
    setOption3("");
    setOption4("");
    setCorrectAnswer("");
    setEditingItem(null);
  };

  const openAddModal = () => {
    resetForm();
    setModalVisible(true);
  };

  const openEditModal = (item: QuizItem) => {
    setEditingItem(item);
    setQuestion(item.question);
    setOption1(item.options[0] || "");
    setOption2(item.options[1] || "");
    setOption3(item.options[2] || "");
    setOption4(item.options[3] || "");
    setCorrectAnswer(item.correctAnswer);
    setModalVisible(true);
  };

  const handleSave = () => {
    if (
      !question.trim() ||
      !option1.trim() ||
      !option2.trim() ||
      !option3.trim() ||
      !option4.trim() ||
      !correctAnswer.trim()
    ) {
      Alert.alert("Error", "Please complete all fields.");
      return;
    }

    const newItem = {
      question,
      options: [option1, option2, option3, option4],
      correctAnswer,
    };

    if (editingItem) {
      editQuizItem(editingItem.id, newItem);
    } else {
      addQuizItem(newItem);
    }

    setModalVisible(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    Alert.alert("Delete Quiz Item", "Are you sure you want to delete this item?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => deleteQuizItem(id),
      },
    ]);
  };

  const saveTimer = () => {
    const parsed = Number(timerInput);

    if (isNaN(parsed) || parsed <= 0) {
      Alert.alert("Invalid Timer", "Please enter a valid number of minutes.");
      return;
    }

    setTimerMinutes(parsed);
    Alert.alert("Saved", `Timer set to ${parsed} minute(s).`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quiz Settings</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Quiz Timer (minutes)</Text>
        <TextInput
          style={styles.input}
          value={timerInput}
          onChangeText={setTimerInput}
          keyboardType="numeric"
          placeholder="Enter timer in minutes"
          placeholderTextColor="#64748b"
        />
        <Pressable style={styles.saveButton} onPress={saveTimer}>
          <Text style={styles.saveButtonText}>Save Timer</Text>
        </Pressable>
      </View>

      <Pressable style={styles.addButton} onPress={openAddModal}>
        <Text style={styles.addButtonText}>+ Add Quiz Item</Text>
      </Pressable>

      <FlatList
        data={quizItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        renderItem={({ item, index }) => (
          <View style={styles.itemCard}>
            <Text style={styles.itemQuestion}>
              {index + 1}. {item.question}
            </Text>
            <Text style={styles.itemAnswer}>
              Correct Answer: {item.correctAnswer}
            </Text>

            <View style={styles.buttonRow}>
              <Pressable
                style={[styles.smallButton, styles.editButton]}
                onPress={() => openEditModal(item)}
              >
                <Text style={styles.smallButtonText}>Edit</Text>
              </Pressable>

              <Pressable
                style={[styles.smallButton, styles.deleteButton]}
                onPress={() => handleDelete(item.id)}
              >
                <Text style={styles.smallButtonText}>Delete</Text>
              </Pressable>
            </View>
          </View>
        )}
      />

      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {editingItem ? "Edit Quiz Item" : "Add Quiz Item"}
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Question"
            placeholderTextColor="#64748b"
            value={question}
            onChangeText={setQuestion}
          />
          <TextInput
            style={styles.input}
            placeholder="Option 1"
            placeholderTextColor="#64748b"
            value={option1}
            onChangeText={setOption1}
          />
          <TextInput
            style={styles.input}
            placeholder="Option 2"
            placeholderTextColor="#64748b"
            value={option2}
            onChangeText={setOption2}
          />
          <TextInput
            style={styles.input}
            placeholder="Option 3"
            placeholderTextColor="#64748b"
            value={option3}
            onChangeText={setOption3}
          />
          <TextInput
            style={styles.input}
            placeholder="Option 4"
            placeholderTextColor="#64748b"
            value={option4}
            onChangeText={setOption4}
          />
          <TextInput
            style={styles.input}
            placeholder="Correct Answer"
            placeholderTextColor="#64748b"
            value={correctAnswer}
            onChangeText={setCorrectAnswer}
          />

          <Pressable style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Item</Text>
          </Pressable>

          <Pressable
            style={[styles.cancelButton]}
            onPress={() => {
              setModalVisible(false);
              resetForm();
            }}
          >
            <Text style={styles.smallButtonText}>Cancel</Text>
          </Pressable>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 20,
  },
  section: {
    backgroundColor: "#111827",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#1f2937",
  },
  label: {
    color: "#cbd5e1",
    marginBottom: 10,
    fontSize: 15,
  },
  input: {
    backgroundColor: "#0f172a",
    color: "#fff",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 12,
  },
  saveButton: {
    backgroundColor: "#22c55e",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#03120a",
    fontWeight: "700",
    fontSize: 15,
  },
  addButton: {
    backgroundColor: "#16a34a",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 16,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
  itemCard: {
    backgroundColor: "#111827",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#1f2937",
  },
  itemQuestion: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  itemAnswer: {
    color: "#94a3b8",
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: "row",
    gap: 10,
  },
  smallButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  editButton: {
    backgroundColor: "#2563eb",
  },
  deleteButton: {
    backgroundColor: "#dc2626",
  },
  cancelButton: {
    backgroundColor: "#334155",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  smallButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
    justifyContent: "center",
  },
  modalTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
});