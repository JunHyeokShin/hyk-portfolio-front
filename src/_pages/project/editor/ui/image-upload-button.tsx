import { useRef, type RefObject } from "react";

import styles from "./image-upload-button.module.css";

export function ImageUploadButton({
  title,
  apiKeyRef,
  onSelect,
}: {
  title: string;
  apiKeyRef: RefObject<HTMLInputElement | null>;
  onSelect: (file: File) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);

  function handleClick() {
    if (apiKeyRef.current!.reportValidity()) {
      fileRef.current!.click();
    }
  }

  return (
    <>
      <input
        type="file"
        accept="image/*"
        hidden
        onChange={(event) => {
          const input = event.currentTarget;
          const file = input.files?.[0];
          if (file) {
            onSelect(file);
            input.value = "";
          }
        }}
        ref={fileRef}
      />
      <button className={styles.button} type="button" title={title} onClick={handleClick}>
        <ImageUploadIcon className={styles.icon} />
      </button>
    </>
  );
}

function ImageUploadIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" />
      <path d="m14 19.5 3-3 3 3" />
      <path d="M17 22v-5.5" />
      <circle cx="9" cy="9" r="2" />
    </svg>
  );
}
