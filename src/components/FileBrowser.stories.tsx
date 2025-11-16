import type { Meta, StoryObj } from "@storybook/react";
import { FileBrowser } from "../components/FileBrowser";

const meta: Meta<typeof FileBrowser> = {
  title: "Components/FileBrowser",
  component: FileBrowser,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof FileBrowser>;

const sampleFiles: Record<string, string> = {
  "utils.ts": `export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function extractStringFromMessageContent(message: Message): string {
  return typeof message.content === "string"
    ? message.content
    : Array.isArray(message.content)
    ? message.content
        .filter(
          (c: unknown) =>
            (typeof c === "object" &&
              c !== null &&
              "type" in c &&
              (c as { type: string }).type === "text") ||
            typeof c === "string"
        )
        .map((c: unknown) =>
          typeof c === "string"
            ? c
            : typeof c === "object" && c !== null && "text" in c
            ? (c as { text?: string }).text || ""
            : ""
        )
        .join("")
    : "";
}`,
  "config.ts": `export interface StandaloneConfig {
  deploymentUrl: string;
  assistantId: string;
  langsmithApiKey?: string;
}

export function getConfig(): StandaloneConfig | null {
  if (typeof window === 'undefined') return null;

  const config = localStorage.getItem('deep-agents-config');
  return config ? JSON.parse(config) : null;
}

export function saveConfig(config: StandaloneConfig): void {
  if (typeof window === 'undefined') return;

  localStorage.setItem('deep-agents-config', JSON.stringify(config));
}`,
  "types.ts": `export interface TodoItem {
  id: string;
  content: string;
  status: "pending" | "in_progress" | "completed";
  updatedAt?: Date;
}

export interface ToolCall {
  id: string;
  name: string;
  args: Record<string, unknown>;
  result?: string;
  status: "pending" | "completed" | "error" | "interrupted";
}`,
};

export const Default: Story = {
  args: {
    files: sampleFiles,
    editDisabled: false,
    gridCols: 3,
  },
};

export const SingleColumn: Story = {
  args: {
    files: sampleFiles,
    editDisabled: false,
    gridCols: 1,
  },
};

export const EditDisabled: Story = {
  args: {
    files: sampleFiles,
    editDisabled: true,
    gridCols: 2,
  },
};

export const Empty: Story = {
  args: {
    files: {},
    editDisabled: false,
  },
};

export const SingleFile: Story = {
  args: {
    files: {
      "hello.ts": 'console.log("Hello, World!");',
    },
    editDisabled: false,
  },
};
