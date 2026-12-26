
import { type SubmitEvent } from "react";
type Props = {
  onSwitch: () => void;
  onLogin: (e : SubmitEvent<HTMLFormElement>) => void;
  error: string;
};

export default function Loginform({
  onSwitch,
  onLogin,
  error,
}: Props) {

 

  return (
    <form onSubmit={onLogin}>
      <label>
        ユーザー名
        <input type="text" name="username" required autoComplete="username" />
      </label>

      <label>
        パスワード
        <input
          type="password"
          name="password"
          required
          autoComplete="current-password"
        />
      </label>

      {error && <p>{error}</p>}

      <button type="submit">ログイン</button>

      <button type="button" onClick={onSwitch}>
        アカウント登録はこちらから
      </button>

    </form>
  );
}
