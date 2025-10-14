import { useState } from "react";
import { View, Text, TextInput, Button, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // 👈 recomendado

type Msg = { role: "user" | "assistant"; content: string };
type ChatResponse = { assistant_message: Msg; conversation_id?: string };

export default function ChatScreen() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");

  // Ajusta esta IP según tu caso:
  const API_BASE = "http://192.168.137.1:8000";
  // Android emulador: "http://10.0.2.2:8000"
  // iOS simulador: "http://localhost:8000"
  // Dispositivo físico: "http://<IP_DE_TU_PC>:8000"

  const send = async () => {
    if (!input.trim()) return;

    const newMessages: Msg[] = [...messages, { role: "user", content: input }];
    setMessages(newMessages);
    setInput("");

    try {
      const res = await fetch(`${API_BASE}/v1/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data: ChatResponse = await res.json();
      setMessages([...newMessages, data.assistant_message]);
    } catch (e) {
      setMessages([
        ...newMessages,
        { role: "assistant", content: "No me pude conectar al servidor 😢" },
      ]);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 16 }}>
      <FlatList
        style={{ flex: 1 }}
        data={messages}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => (
          <View style={{ marginVertical: 6 }}>
            <Text style={{ fontWeight: "bold" }}>
              {item.role === "user" ? "Tú" : "Bot"}
            </Text>
            <Text>{item.content}</Text>
          </View>
        )}
      />
      <View style={{ flexDirection: "row", columnGap: 8 }}>
        <TextInput
          style={{ flex: 1, borderWidth: 1, borderRadius: 8, padding: 8 }}
          placeholder="Escribe tu mensaje…"
          value={input}
          onChangeText={setInput}
        />
        <Button title="Enviar" onPress={send} />
      </View>
    </SafeAreaView>
  );
}
