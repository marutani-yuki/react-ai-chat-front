import { useState } from "react";
import type { User } from "../types/User";

type Props = {
  onLogout: () => void;
  user: User;
};

export default function UserMenu({ onLogout , user}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(!isOpen)}>{user.name}</button>

      {isOpen && (
        <button
          onClick={() => {
            setIsOpen(false);
            onLogout();
          }}
        >
          ログアウト
        </button>
      )}
    </>
  );
}
