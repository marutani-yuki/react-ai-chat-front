type ChatRole = "user" | "assistant";

export type Message = {
  id: number | string;
  role: ChatRole;
  content: string;
  createdAt: string;
};
