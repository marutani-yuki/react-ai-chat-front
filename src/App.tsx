import { Send } from "lucide-react";
import { useEffect, useRef, useState, type SubmitEvent } from "react";

export default function App() {

  type ChatRole = "user" | "assistant";
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  // type Message = {
  //   id: number | null;
  //   role: ChatRole;
  //   content: string;
  //   createdAt: string;
  // };

  type GuestMessage = {
    id: string;
    role: ChatRole;
    content: string;
    createdAt: string;
  };

  // type User = {
  //   id: number;
  //   name: string;
  // };

  const [text, setText] = useState("");
  // const [messages, setMessages] = useState<Message[]>([]);
  const [guestMessages, setGuestMessages] = useState<GuestMessage[]>([]);
  // const [auth, setAuth] = useState<{ user: User | null; isLoading: boolean }>({
  //   user: null,
  //   isLoading: true,
  // });

  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    fetch("api/auth/me", { credentials: "include" });
  });

  //アクセス時の処理
  useEffect(() => {
    async function loadMessages() {
      try {
        const res = await fetch(`${API_BASE_URL}/api/messages`);
        if (!res.ok) {
          throw new Error(`HTTP error status:  ${res.status}`);
        }
        // const history = await res.json();
        // setMessages(history);
      } catch (err) {
        console.error(err);
      }
    }

    loadMessages();
  }, []);

  // //メッセージが送信されたときの処理
  // const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
  //   e.preventDefault();

  //   //メッセージが空の場合はスルー
  //   const trimmed = text.trim();
  //   if (!trimmed) return;

  //   //送信されたメッセージを一覧の末尾に追加
  //   const tempId = -Date.now();
  //   setMessages((prev) => [
  //     ...prev,
  //     {
  //       id: tempId,
  //       role: "user",
  //       content: trimmed,
  //       createdAt: new Date().toISOString(),
  //     },
  //   ]);

  //   //入力ボックスを空にする
  //   setText("");

  //   //バックエンドにメッセージを送って返信を受け取る
  //   try {
  //     const response = await fetch(`${API_BASE_URL}/api/messages`, {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({ content: trimmed })
  //     });

  //     if (!response.ok) {
  //       throw new Error(`HTTP error: ${response.status}`);
  //     }
  //     const responseMessages = await response.json();
  //     const userResponse = responseMessages[0];
  //     const aiResponse = responseMessages[1];

  //     //ユーザーの仮メッセージデータを実データに書き換える
  //     setMessages((prev) =>
  //       prev.map((msg) =>
  //         msg.id === tempId
  //           ? {
  //               ...msg,
  //               id: userResponse.id,
  //               createdAt: userResponse.createdAt,
  //             }
  //           : msg,
  //       ),
  //     );

  //     //aiの返答をメッセージ配列に格納
  //     setMessages((prev) => [...prev, aiResponse]);
  //   } catch (err) {
  //     console.error(err);
  //   }
  // };

  //ゲストユーザー時の処理
  const handleGuestSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    //メッセージが空の場合はスルー
    const trimmed = text.trim();
    if (!trimmed) return;

    //送信されたメッセージを一覧の末尾に追加
    setGuestMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        role: "user",
        content: trimmed,
        createdAt: new Date().toISOString(),
      },
    ]);

    //入力ボックスを空にする
    setText("");

    //バックエンドにメッセージを送って返信を受け取る
    try {
      const response = await fetch(`${API_BASE_URL}/api/guest/message`, {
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
      setGuestMessages((prev) => [...prev, {
      id: crypto.randomUUID(),
        role: "user",
        content: aiResponse.content,
        createdAt: new Date().toISOString(),
      }]);
    } catch (err) {
      console.error(err);
    }
  }

    const handleLogin = async (e: SubmitEvent<HTMLFormElement>) => {
      e.preventDefault();
  };

  // const handleDelete = async () => {
  //   try {
  //     const res = await fetch(`${API_BASE_URL}/api/messages`, {
  //       method: "DELETE",
  //     });
  //     if (!res.ok) {
  //       throw new Error(`HTTP error status: ${res.status}`);
  //     }
  //     setMessages([]);
  //   } catch (err) {
  //     console.error("削除エラー", err);
  //   }
  // };

  return (
    <div className="flex flex-col h-dvh">
      <header className="bg-gray-300 p-3 font-medium sticky top-0 flex">
        <p>AIチャット</p>

        <button type="button" onClick={() => dialogRef.current?.showModal()}>ログイン</button>
        <dialog ref={dialogRef}>
          <form method="dialog" onSubmit={handleLogin}>
          <label>
            ユーザー名
              <input type="text" name="username" required />
          </label>
          <label>
          パスワード
          <input type="password" name="password" required />
          </label>
          <button type="submit">ログイン</button>
          <button type="submit" formNoValidate>キャンセル</button>
          </form>
        </dialog>

        <button
          type="button"
          // onClick={() => handleDelete()}
          className=" bg-gray-100 rounded-md ml-auto p-1"
        >
          履歴を削除
        </button>
      </header>

      <main className="flex-1 bg-gray-100 pb-32">
        <ul className="flex flex-col max-w-3xl mx-auto">
          {guestMessages.map((msg) => (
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
        <form onSubmit={handleGuestSubmit} className="flex">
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
