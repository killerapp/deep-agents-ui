import * as React from 'react';
import React__default, { ReactNode } from 'react';
import * as _langchain_langgraph_sdk from '@langchain/langgraph-sdk';
import { Assistant, Message, Interrupt, Checkpoint, Thread as Thread$1 } from '@langchain/langgraph-sdk';
export { Assistant, Checkpoint, Interrupt, Message } from '@langchain/langgraph-sdk';
import * as _langchain_langgraph_sdk_react from '@langchain/langgraph-sdk/react';
import { UseStreamThread } from '@langchain/langgraph-sdk/react';
import * as swr_infinite from 'swr/infinite';
import { ClassValue } from 'clsx';

interface ChatInterfaceProps {
    assistant: Assistant | null;
    debugMode: boolean;
    view?: "chat" | "workflow";
    onViewChange?: (view: "chat" | "workflow") => void;
    hideInternalToggle?: boolean;
    InterruptActionsRenderer?: React__default.ComponentType;
    onInput?: (input: string) => void;
    controls: React__default.ReactNode;
    banner?: React__default.ReactNode;
    skeleton: React__default.ReactNode;
}
declare const ChatInterface: React__default.NamedExoticComponent<ChatInterfaceProps>;

interface ToolCall$1 {
    id: string;
    name: string;
    args: Record<string, unknown>;
    result?: string;
    status: "pending" | "completed" | "error" | "interrupted";
}
interface SubAgent$1 {
    id: string;
    name: string;
    subAgentName: string;
    input: Record<string, unknown>;
    output?: Record<string, unknown>;
    status: "pending" | "active" | "completed" | "error";
}
interface FileItem$1 {
    path: string;
    content: string;
}
interface TodoItem$1 {
    id: string;
    content: string;
    status: "pending" | "in_progress" | "completed";
    updatedAt?: Date;
}

interface ChatMessageProps {
    message: Message;
    toolCalls: ToolCall$1[];
    onRestartFromAIMessage: (message: Message) => void;
    onRestartFromSubTask: (toolCallId: string) => void;
    debugMode?: boolean;
    isLastMessage?: boolean;
    isLoading?: boolean;
    interrupt?: Interrupt;
    ui?: any[];
    stream?: any;
}
declare const ChatMessage: React__default.NamedExoticComponent<ChatMessageProps>;

interface ThreadListProps {
    onThreadSelect: (id: string) => void;
    onMutateReady?: (mutate: () => void) => void;
    onClose?: () => void;
    onInterruptCountChange?: (count: number) => void;
}
declare function ThreadList({ onThreadSelect, onMutateReady, onClose, onInterruptCountChange, }: ThreadListProps): React.JSX.Element;

interface StandaloneConfig {
    deploymentUrl: string;
    assistantId: string;
    langsmithApiKey?: string;
}
declare function getConfig(): StandaloneConfig | null;
declare function saveConfig(config: StandaloneConfig): void;

interface ConfigDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSave: (config: StandaloneConfig) => void;
    initialConfig?: StandaloneConfig;
}
declare function ConfigDialog({ open, onOpenChange, onSave, initialConfig, }: ConfigDialogProps): React.JSX.Element;

declare const FileViewDialog: React__default.NamedExoticComponent<{
    file: FileItem$1 | null;
    onSaveFile: (fileName: string, content: string) => Promise<void>;
    onClose: () => void;
    editDisabled: boolean;
}>;

interface MarkdownContentProps {
    content: string;
    className?: string;
}
declare const MarkdownContent: React__default.NamedExoticComponent<MarkdownContentProps>;

interface SubAgentIndicatorProps {
    subAgent: SubAgent$1;
    onClick: () => void;
    isExpanded?: boolean;
}
declare const SubAgentIndicator: React__default.NamedExoticComponent<SubAgentIndicatorProps>;

declare const TasksFilesSidebar: React__default.NamedExoticComponent<{
    todos: TodoItem$1[];
    files: Record<string, string>;
    setFiles: (files: Record<string, string>) => Promise<void>;
}>;

interface ToolCallBoxProps {
    toolCall: ToolCall$1;
    uiComponent?: any;
    stream?: any;
    isInterrupted?: boolean;
}
declare const ToolCallBox: React__default.NamedExoticComponent<ToolCallBoxProps>;

interface ClientProviderProps {
    children: ReactNode;
    deploymentUrl: string;
    apiKey: string;
}
declare function ClientProvider({ children, deploymentUrl, apiKey, }: ClientProviderProps): React.JSX.Element;

type BagTemplate = {
    ConfigurableType?: Record<string, unknown>;
    InterruptType?: unknown;
    CustomEventType?: unknown;
    UpdateType?: unknown;
};

type StateType$1 = {
    messages: Message[];
    todos: TodoItem$1[];
    files: Record<string, string>;
    email?: {
        id?: string;
        subject?: string;
        page_content?: string;
    };
    ui?: any;
};

interface ChatProviderProps {
    children: ReactNode;
    activeAssistant: Assistant | null;
    onHistoryRevalidate?: () => void;
    thread?: UseStreamThread<StateType$1>;
}
declare function ChatProvider({ children, activeAssistant, onHistoryRevalidate, thread, }: ChatProviderProps): React.JSX.Element;

interface ToolCall {
    id: string;
    name: string;
    args: Record<string, unknown>;
    result?: string;
    status: "pending" | "completed" | "error" | "interrupted";
}
interface SubAgent {
    id: string;
    name: string;
    subAgentName: string;
    input: Record<string, unknown>;
    output?: Record<string, unknown>;
    status: "pending" | "active" | "completed" | "error";
}
interface FileItem {
    path: string;
    content: string;
}
interface TodoItem {
    id: string;
    content: string;
    status: "pending" | "in_progress" | "completed";
    updatedAt?: Date;
}
interface Thread {
    id: string;
    title: string;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Configuration for a human interrupt, specifying what actions
 * are allowed when handling the interrupt.
 */
interface HumanInterruptConfig {
    allow_ignore: boolean;
    allow_respond: boolean;
    allow_edit: boolean;
    allow_accept: boolean;
}
/**
 * Action request from the agent to the human.
 * This is part of a HumanInterrupt.
 */
interface ActionRequest {
    action: string;
    args: Record<string, any>;
}
/**
 * Represents a human interrupt in the agent flow.
 * Similar to the LangGraph Interrupt type but with specific fields
 * for human interaction.
 */
interface HumanInterrupt {
    action_request: ActionRequest;
    config: HumanInterruptConfig;
    description?: string;
}
/**
 * Human response to an agent interrupt.
 * Can be one of several types: accept, ignore, provide a response, or edit.
 */
type HumanResponse = {
    type: "accept" | "ignore" | "response" | "edit";
    args: null | string | ActionRequest;
};

type StateType = {
    messages: Message[];
    todos: TodoItem[];
    files: Record<string, string>;
    email?: {
        id?: string;
        subject?: string;
        page_content?: string;
    };
    ui?: any;
};
declare function useChat({ activeAssistant, onHistoryRevalidate, thread, }: {
    activeAssistant: Assistant | null;
    onHistoryRevalidate?: () => void;
    thread?: UseStreamThread<StateType>;
}): {
    stream: _langchain_langgraph_sdk_react.UseStream<StateType, BagTemplate>;
    todos: TodoItem[];
    files: Record<string, string>;
    email: {
        id?: string;
        subject?: string;
        page_content?: string;
    } | undefined;
    ui: any;
    setFiles: (files: Record<string, string>) => Promise<void>;
    messages: Message[];
    isLoading: boolean;
    isThreadLoading: boolean;
    interrupt: _langchain_langgraph_sdk.Interrupt<unknown> | undefined;
    getMessagesMetadata: (message: Message, index?: number) => _langchain_langgraph_sdk_react.MessageMetadata<StateType> | undefined;
    sendMessage: (content: string) => void;
    runSingleStep: (messages: Message[], checkpoint?: Checkpoint, isRerunningSubagent?: boolean, optimisticMessages?: Message[]) => void;
    continueStream: (hasTaskToolCall?: boolean) => void;
    stopStream: () => void;
    sendHumanResponse: (response: HumanResponse[]) => void;
    markCurrentThreadAsResolved: () => void;
};

interface ThreadItem {
    id: string;
    updatedAt: Date;
    status: Thread$1["status"];
    title: string;
    description: string;
    assistantId?: string;
}
declare function useThreads(props: {
    status?: Thread$1["status"];
    limit?: number;
}): swr_infinite.SWRInfiniteResponse<ThreadItem[], any>;

declare function cn(...inputs: ClassValue[]): string;
declare function extractStringFromMessageContent(message: Message): string;
declare function isPreparingToCallTaskTool(messages: Message[]): boolean;

export { type ActionRequest, ChatInterface, ChatMessage, ChatProvider, ClientProvider, ConfigDialog, type FileItem, FileViewDialog, type HumanInterrupt, type HumanInterruptConfig, type HumanResponse, MarkdownContent, type StandaloneConfig, type SubAgent, SubAgentIndicator, TasksFilesSidebar, type Thread, ThreadList, type TodoItem, type ToolCall, ToolCallBox, cn, extractStringFromMessageContent, getConfig, isPreparingToCallTaskTool, saveConfig, useChat, useThreads };
