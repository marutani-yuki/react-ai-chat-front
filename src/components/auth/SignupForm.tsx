import { type SubmitEvent } from "react";
type Props = {
  onSwitch: () => void;
  onSignup: (e: SubmitEvent<HTMLFormElement>) => void;
  error: string;
};

export default function SignupForm({ onSwitch, onSignup, error }: Props) {
  return (
    <form onSubmit={onSignup}>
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
          autoComplete="new-password"
        />
      </label>

      {error && <p>{error}</p>}

      <button type="submit">登録</button>

      <button type="button" onClick={onSwitch}>
        すでにアカウントをお持ちの方
      </button>
    </form>
  );
}
