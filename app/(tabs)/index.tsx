import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useQuiz } from "../quiz-context";

export default function PreviewQuizScreen() {
  const { quizItems, timerMinutes } = useQuiz();

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timerMinutes * 60);

  useEffect(() => {
    setTimeLeft(timerMinutes * 60);
    setAnswers({});
    setSubmitted(false);
  }, [timerMinutes, quizItems]);

  useEffect(() => {
    if (submitted) return;

    if (timeLeft <= 0) {
      handleSubmit(true);
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, submitted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const score = useMemo(() => {
    return quizItems.reduce((total, item) => {
      return total + (answers[item.id] === item.correctAnswer ? 1 : 0);
    }, 0);
  }, [answers, quizItems]);

  const handleSelect = (questionId: string, answer: string) => {
    if (submitted) return;
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleSubmit = (auto = false) => {
    if (submitted) return;

    const finalScore = quizItems.reduce((total, item) => {
      return total + (answers[item.id] === item.correctAnswer ? 1 : 0);
    }, 0);

    setSubmitted(true);

    Alert.alert(
      auto ? "Time is up!" : "Quiz Submitted",
      `Your score is ${finalScore} out of ${quizItems.length}`
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Preview Quiz</Text>

      <View style={styles.timerBox}>
        <Text style={styles.timerLabel}>Time Remaining</Text>
        <Text style={styles.timerValue}>{formatTime(timeLeft)}</Text>
      </View>

      {quizItems.map((item, index) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.question}>
            {index + 1}. {item.question}
          </Text>

          {item.options.map((option) => {
            const selected = answers[item.id] === option;

            return (
              <Pressable
                key={option}
                style={[styles.optionButton, selected && styles.selectedOption]}
                onPress={() => handleSelect(item.id, option)}
              >
                <Text style={styles.optionText}>{option}</Text>
              </Pressable>
            );
          })}
        </View>
      ))}

      <Pressable style={styles.submitButton} onPress={() => handleSubmit(false)}>
        <Text style={styles.submitText}>Submit Quiz</Text>
      </Pressable>

      {submitted && (
        <View style={styles.resultBox}>
          <Text style={styles.resultText}>
            Final Score: {score} / {quizItems.length}
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#020617",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 20,
  },
  timerBox: {
    backgroundColor: "#111827",
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#1f2937",
  },
  timerLabel: {
    color: "#94a3b8",
    fontSize: 14,
  },
  timerValue: {
    color: "#22c55e",
    fontSize: 28,
    fontWeight: "700",
    marginTop: 6,
  },
  card: {
    backgroundColor: "#111827",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#1f2937",
  },
  question: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 12,
  },
  optionButton: {
    backgroundColor: "#1f2937",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  selectedOption: {
    backgroundColor: "#14532d",
    borderWidth: 1,
    borderColor: "#22c55e",
  },
  optionText: {
    color: "#fff",
    fontSize: 15,
  },
  submitButton: {
    backgroundColor: "#22c55e",
    padding: 15,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 8,
  },
  submitText: {
    color: "#03120a",
    fontSize: 16,
    fontWeight: "700",
  },
  resultBox: {
    marginTop: 20,
    backgroundColor: "#0f172a",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#334155",
  },
  resultText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});