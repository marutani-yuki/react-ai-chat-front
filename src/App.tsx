import { useState, type SubmitEvent } from "react";
import { Send } from "lucide-react";

export default function App() {
  type Role = "user" | "assistant";

  type Message = {
    id: string;
    role: Role;
    content: string;
  };

  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);

  //メッセージが送信されたときの処理
  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    //メッセージが空の場合はスルー
    const trimmed = text.trim();
    if (!trimmed) return;

    //送信されたメッセージを一覧の末尾に追加
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: "user", content: trimmed },
    ]);

    //入力ボックスを空にする
    setText("");

    //バックエンドにメッセージを送って返信を受け取る
    try {
      const res = await fetch("http://localhost:8080/api/hello", {
        method: "POST",
        headers: {
          "Content-Type": "text/plain",
        },
        body: trimmed,
      });
      const bodyText = await res.text();
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "assistant", content: bodyText },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "assistant", content: String(err) },
      ]);
    }
  };

  return (
    <div className="flex flex-col h-dvh">
      <header className="bg-gray-300 p-3 font-medium sticky top-0">
        <p>AIチャット</p>
      </header>

      <main className="flex-1 bg-gray-100 pb-32">
        <ul className="flex flex-col max-w-3xl mx-auto">
          {messages.map((msg) => (
            <li
              className={` m-3 w-fit max-w-3/4 wrap-break-word p-3 rounded-3xl ${
                msg.role === "user" ? "self-end bg-gray-200" : "justify-start"
              }`}
              key={msg.id}
            >
              {msg.content}
            </li>
          ))}
        </ul>
      </main>

      <footer className="bg-gray-50 pb-1 pt-2 px-3 fixed bottom-4 border border-gray-200 left-1/2 -translate-x-1/2 max-w-lg w-full rounded-full shadow-lg">
        <form onSubmit={handleSubmit} className="flex">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="メッセージを入力"
            className="focus:outline-none flex-1"
          />
          <button
            type="submit"
            title="送信"
            className="hover:bg-gray-300 p-1 rounded-full"
          >
            <Send></Send>
          </button>
        </form>
      </footer>
    </div>
  );
}
