import { CameraIcon, ChatIcon } from "./icons";

export default function Footer() {
  return (
    <footer>
      <a href="https://example.com/photos" aria-label="Photos">
        <CameraIcon />
      </a>
      <a href="https://example.com/chat" aria-label="Chat">
        <ChatIcon />
      </a>
    </footer>
  );
}
