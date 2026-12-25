import { useEffect, useEffectEvent, useRef } from "react";

interface UseKeySequenceOptions {
  timeout?: number;
  enabled?: boolean;
  allowInInputs?: boolean;
}

const MODIFIER_KEYS = new Set(["shift", "control", "alt", "meta", "altgraph", "capslock"]);
const MODIFIER_CODE = /^(shift|control|alt|meta)(left|right)$/;

function isModifier(key: string): boolean {
  const name = key.toLowerCase();
  return MODIFIER_KEYS.has(name) || MODIFIER_CODE.test(name);
}

function matches(event: KeyboardEvent, key: string): boolean {
  const name = key.toLowerCase();
  return event.key.toLowerCase() === name || event.code.toLowerCase() === name;
}

function isEditable(event: KeyboardEvent): boolean {
  const target = event.composedPath()[0];
  return target instanceof HTMLElement && (target.isContentEditable || target.matches("input, textarea, select"));
}

export function useKeySequence(
  sequence: readonly string[],
  callback: (event: KeyboardEvent) => void,
  { timeout = 1000, enabled = true, allowInInputs = false }: UseKeySequenceOptions = {},
): void {
  const pressedRef = useRef<KeyboardEvent[]>([]);

  const onKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (sequence.length === 0 || !event.key || event.repeat) return;
    if (!allowInInputs && isEditable(event)) return;

    if (!sequence.some(isModifier)) {
      if (isModifier(event.key) || event.ctrlKey || event.metaKey || event.altKey) return;
    }

    const previous = pressedRef.current;
    const last = previous.at(-1);
    const expired = last !== undefined && event.timeStamp - last.timeStamp > timeout;
    const pressed = [...(expired ? [] : previous), event].slice(-sequence.length);

    const completed =
      pressed.length === sequence.length && sequence.every((key, index) => matches(pressed[index]!, key));

    pressedRef.current = completed ? [] : pressed;
    if (completed) callback(event);
  });

  useEffect(() => {
    if (!enabled) return;

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      pressedRef.current = [];
    };
  }, [enabled]);
}
