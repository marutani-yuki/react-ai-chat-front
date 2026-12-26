import { Send } from "lucide-react";
import type { Message } from "../types/Message";

type Props = {
    text: string;
    messages: Message[];
    onTextChange: (value: string) => void;
    onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
}
export default function Chat({text, messages, onTextChange, onSubmit}: Props){


    return ( 
        <>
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
        <form onSubmit={onSubmit} className="flex">
          <input
            value={text}
            onChange={(e) => onTextChange(e.target.value)}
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
       </>
       );
     
}