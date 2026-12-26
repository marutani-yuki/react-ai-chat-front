import type { User } from "../types/User";
import UserMenu from "./UserMenu";

type Props = {
  user: User | null;
  onLoginClick: () => void;
  onDelete: () => void;
  onLogout: () => void;
};

export default function Header({
  user,
  onLoginClick,
  onDelete,
  onLogout,
}: Props) {
  return (
    <header className="bg-gray-300 p-3 font-medium sticky top-0 flex">
      <p>AIチャット</p>

      {user ? (
       <UserMenu onLogout={onLogout} user={user} />
      ) : (
        <button type="button" onClick={onLoginClick}>
          ログイン
        </button>
      )}

      <button
        type="button"
        onClick={onDelete}
        className=" bg-gray-100 rounded-md ml-auto p-1"
      >
        履歴を削除
      </button>
    </header>
  );
}
