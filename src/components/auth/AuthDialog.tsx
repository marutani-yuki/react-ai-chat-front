import { useRef, useState, type SubmitEvent } from "react";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";

type Props = {
  onSignup: (e: SubmitEvent<HTMLFormElement>) => void;
  onLogin: (e: SubmitEvent<HTMLFormElement>) => void;
  onClose: () => void;
  error: string;
  
};

export default function AuthDialog({ onLogin, onSignup, onClose, error }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<"login" | "signup">("login");

  return (
    <dialog ref={dialogRef} open>
      {mode === "login" ? (
        <LoginForm onSwitch={() => {setMode("signup")}} onLogin={onLogin} error={error} />
      ) : (
        <SignupForm onSwitch={() => setMode("login")} onSignup={onSignup} error={error}/>
      )}

      <button type="button" onClick={onClose}>
        キャンセル
      </button>
    </dialog>
  );
}
