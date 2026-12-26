import { useEffect, useState, type SubmitEvent } from "react";
import AuthDialog from "./components/auth/AuthDialog";
import Chat from "./components/Chat";
import Header from "./components/Header";
import { API_BASE_URL } from "./config";
import type { Message } from "./types/Message";
import type { User } from "./types/User";

//credentials付きのfetch送信関数
const apiFetch = (path: string, init: RequestInit = {}) =>
  fetch(`${API_BASE_URL}${path}`, {
    ...init,
    credentials: "include",
  });

export default function App() {
  const [text, setText] = useState("");

  //画面に表示するメッセージ配列
  const [messages, setMessages] = useState<Message[]>([]);

  const [user, setUser] = useState<User | null>(null);

  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);

  const [error, setError] = useState("");

  //サイトアクセス時の初回処理
  useEffect(() => {
    async function loadMessages() {
      try {
        const meRes = await apiFetch("/api/auth/me");
        if (!meRes.ok) {
          throw new Error(`HTTP error status:  ${meRes.status}`);
        }
        const currentUser: User = await meRes.json();
        setUser(currentUser);

        const msgRes = await apiFetch("/api/messages");
        const history = await msgRes.json();
        setMessages(history);
      } catch (err) {
        console.error(err);
      }
    }

    loadMessages();
  }, []);

  //ログイン状態が変化したときの処理
  useEffect(() => {
    if (!user?.id) return;
    let ignore = false;
    const loadMessages = async () => {
      const res = await apiFetch("/api/messages");
      if (!res.ok) return;
      const data: Message[] = await res.json();
      if (!ignore) {
        setMessages(data);
      }
    };
    loadMessages();

    return () => {
      ignore = true;
      setMessages([]);
    };
  }, [user?.id]);

  //メッセージ送信時の処理
  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      //メッセージが空の場合はスルー
      const trimmed = text.trim();
      if (!trimmed) return;

      //送信されたメッセージを一覧の末尾に追加
      const tempId = crypto.randomUUID();
      setMessages((prev) => [
        ...prev,
        {
          id: tempId,
          role: "user",
          content: trimmed,
          createdAt: new Date().toISOString(),
        },
      ]);

      setText("");

      //ログイン時の処理
      //バックエンドにメッセージを送って返信を受け取る
      if (!user) {
        const response = await apiFetch("/api/guest/message", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ content: trimmed }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        const aiResponse = await response.json();

        //aiの返答をメッセージ配列に格納
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            role: "assistant",
            content: aiResponse.content,
            createdAt: new Date().toISOString(),
          },
        ]);

        //ゲスト時のメッセージ処理
      } else {
        const response = await apiFetch("/api/messages", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ content: trimmed }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        const responseMessages = await response.json();
        const userResponse = responseMessages[0];
        const aiResponse = responseMessages[1];

        //ユーザーの仮メッセージデータを実データに書き換える
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === tempId
              ? {
                  ...msg,
                  id: userResponse.id,
                  createdAt: userResponse.createdAt,
                }
              : msg,
          ),
        );

        //aiの返答をメッセージ配列に格納
        setMessages((prev) => [...prev, aiResponse]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  //サインアップ処理
  const handleSignup = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    //フォームから入力された値を取得
    const form = e.currentTarget;
    const formData = new FormData(form);
    const username = formData.get("username");
    const password = formData.get("password");
    try {
      const res = await apiFetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) throw new Error("登録失敗");
      const data: User = await res.json();
      setUser(data);
      form.reset();
      setError("");
      setIsAuthOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "登録に失敗しました");
    }
  };

  //ログイン処理
  const handleLogin = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;
    try {
      const res = await apiFetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!res.ok) throw new Error("ログインに失敗しました");
      const data: User = await res.json();
      setUser(data);
      form.reset();
      setError("");
      setIsAuthOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "登録に失敗しました");
    }
  };

  //ログアウト処理
  const handleLogout = async () => {
    const res = await apiFetch("/api/auth/logout", {
      method: "POST",
    });
    if (!res.ok) {
      throw new Error("ログアウトに失敗しました");
    }
    setUser(null);
  };

  // ログイン中ユーザーの全てのメッセージを削除する
  const handleDelete = async () => {
    try {
      const res = await apiFetch("/api/messages", {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error(`HTTP error status: ${res.status}`);
      }

      setMessages([]);
    } catch (err) {
      console.error("削除エラー", err);
    }
  };

  return (
    <div className="flex flex-col h-dvh">
      <Header
        user={user}
        onLoginClick={() => setIsAuthOpen(true)}
        onDelete={handleDelete}
        onLogout={handleLogout}
      />

      {isAuthOpen && (
        <AuthDialog
          onClose={() => setIsAuthOpen(false)}
          onLogin={handleLogin}
          onSignup={handleSignup}
          error={error}
        />
      )}

      <Chat
        text={text}
        messages={messages}
        onTextChange={setText}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
