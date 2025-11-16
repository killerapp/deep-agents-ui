"use client";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};

// src/components/ChatInterface.tsx
import React13, {
  useState as useState5,
  useRef as useRef2,
  useCallback as useCallback6,
  useMemo as useMemo6,
  useEffect as useEffect4,
  Fragment
} from "react";

// src/components/ui/button.tsx
import * as React2 from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";

// src/lib/utils.ts
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// src/components/ui/button.tsx
var buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function Button(_a) {
  var _b = _a, {
    className,
    variant,
    size,
    asChild = false
  } = _b, props = __objRest(_b, [
    "className",
    "variant",
    "size",
    "asChild"
  ]);
  const Comp = asChild ? Slot : "button";
  return /* @__PURE__ */ React2.createElement(
    Comp,
    __spreadValues({
      "data-slot": "button",
      className: cn(buttonVariants({ variant, size, className }))
    }, props)
  );
}

// src/components/ChatInterface.tsx
import {
  LoaderCircle,
  Square,
  ArrowUp,
  CheckCircle as CheckCircle2,
  Clock as Clock2,
  Circle as Circle2,
  FileIcon
} from "lucide-react";

// src/app/components/ChatMessage.tsx
import React6, { useMemo as useMemo2, useState as useState2, useCallback as useCallback2 } from "react";
import { RotateCcw } from "lucide-react";

// src/app/components/SubAgentIndicator.tsx
import React3 from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
var SubAgentIndicator = React3.memo(
  ({ subAgent, onClick, isExpanded = true }) => {
    return /* @__PURE__ */ React3.createElement("div", { className: "w-fit max-w-[70vw] overflow-hidden rounded-lg border-none bg-card shadow-none outline-none" }, /* @__PURE__ */ React3.createElement(
      Button,
      {
        variant: "ghost",
        size: "sm",
        onClick,
        className: "flex w-full items-center justify-between gap-2 border-none px-4 py-2 text-left shadow-none outline-none transition-colors duration-200"
      },
      /* @__PURE__ */ React3.createElement("div", { className: "flex w-full items-center justify-between gap-2" }, /* @__PURE__ */ React3.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React3.createElement("span", { className: "font-sans text-[15px] font-bold leading-[140%] tracking-[-0.6px] text-[#3F3F46]" }, subAgent.subAgentName)), isExpanded ? /* @__PURE__ */ React3.createElement(
        ChevronUp,
        {
          size: 14,
          className: "shrink-0 text-[#70707B]"
        }
      ) : /* @__PURE__ */ React3.createElement(
        ChevronDown,
        {
          size: 14,
          className: "shrink-0 text-[#70707B]"
        }
      ))
    ));
  }
);
SubAgentIndicator.displayName = "SubAgentIndicator";

// src/app/components/ToolCallBox.tsx
import React4, { useState, useMemo, useCallback, useEffect } from "react";
import {
  ChevronDown as ChevronDown2,
  ChevronUp as ChevronUp2,
  Terminal,
  AlertCircle,
  Loader2,
  CircleCheckBigIcon,
  StopCircle
} from "lucide-react";
import { LoadExternalComponent } from "@langchain/langgraph-sdk/react-ui";
var ToolCallBox = React4.memo(
  ({ toolCall, uiComponent, stream, isInterrupted }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [expandedArgs, setExpandedArgs] = useState(
      {}
    );
    const { name, args, result, status } = useMemo(() => {
      const toolName = toolCall.name || "Unknown Tool";
      const toolArgs = toolCall.args || "{}";
      let parsedArgs = {};
      try {
        parsedArgs = typeof toolArgs === "string" ? JSON.parse(toolArgs) : toolArgs;
      } catch (e) {
        parsedArgs = { raw: toolArgs };
      }
      const toolResult = toolCall.result || null;
      const toolStatus = isInterrupted ? "interrupted" : toolCall.status || "completed";
      return {
        name: toolName,
        args: parsedArgs,
        result: toolResult,
        status: toolStatus
      };
    }, [toolCall, isInterrupted]);
    const statusIcon = useMemo(() => {
      switch (status) {
        case "completed":
          return /* @__PURE__ */ React4.createElement(CircleCheckBigIcon, null);
        case "error":
          return /* @__PURE__ */ React4.createElement(
            AlertCircle,
            {
              size: 14,
              className: "text-destructive"
            }
          );
        case "pending":
          return /* @__PURE__ */ React4.createElement(
            Loader2,
            {
              size: 14,
              className: "animate-spin"
            }
          );
        case "interrupted":
          return /* @__PURE__ */ React4.createElement(
            StopCircle,
            {
              size: 14,
              className: "text-orange-500"
            }
          );
        default:
          return /* @__PURE__ */ React4.createElement(
            Terminal,
            {
              size: 14,
              className: "text-muted-foreground"
            }
          );
      }
    }, [status]);
    const toggleExpanded = useCallback(() => {
      setIsExpanded((prev) => !prev);
    }, []);
    const toggleArgExpanded = useCallback((argKey) => {
      setExpandedArgs((prev) => __spreadProps(__spreadValues({}, prev), {
        [argKey]: !prev[argKey]
      }));
    }, []);
    const hasContent = result || Object.keys(args).length > 0;
    useEffect(() => {
      if (status === "interrupted" && hasContent) {
        setIsExpanded(true);
      }
    }, [status, hasContent]);
    return /* @__PURE__ */ React4.createElement(
      "div",
      {
        className: cn(
          "w-full overflow-hidden rounded-lg border-none shadow-none outline-none transition-colors duration-200 hover:bg-accent",
          isExpanded && hasContent && "bg-accent"
        )
      },
      /* @__PURE__ */ React4.createElement(
        Button,
        {
          variant: "ghost",
          size: "sm",
          onClick: toggleExpanded,
          className: cn(
            "flex w-full items-center justify-between gap-2 border-none px-2 py-2 text-left shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 disabled:cursor-default"
          ),
          disabled: !hasContent
        },
        /* @__PURE__ */ React4.createElement("div", { className: "flex w-full items-center justify-between gap-2" }, /* @__PURE__ */ React4.createElement("div", { className: "flex items-center gap-2" }, statusIcon, /* @__PURE__ */ React4.createElement("span", { className: "text-[15px] font-medium tracking-[-0.6px] text-foreground" }, name)), hasContent && (isExpanded ? /* @__PURE__ */ React4.createElement(
          ChevronUp2,
          {
            size: 14,
            className: "shrink-0 text-muted-foreground"
          }
        ) : /* @__PURE__ */ React4.createElement(
          ChevronDown2,
          {
            size: 14,
            className: "shrink-0 text-muted-foreground"
          }
        )))
      ),
      isExpanded && hasContent && /* @__PURE__ */ React4.createElement("div", { className: "px-4 pb-4" }, uiComponent && stream ? /* @__PURE__ */ React4.createElement("div", { className: "mt-4" }, /* @__PURE__ */ React4.createElement(
        LoadExternalComponent,
        {
          key: uiComponent.id,
          stream,
          message: uiComponent,
          namespace: "deepagent",
          meta: { status, args, result: result != null ? result : "No Result Yet" }
        }
      )) : /* @__PURE__ */ React4.createElement(React4.Fragment, null, Object.keys(args).length > 0 && /* @__PURE__ */ React4.createElement("div", { className: "mt-4" }, /* @__PURE__ */ React4.createElement("h4", { className: "mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground" }, "Arguments"), /* @__PURE__ */ React4.createElement("div", { className: "space-y-2" }, Object.entries(args).map(([key, value]) => /* @__PURE__ */ React4.createElement(
        "div",
        {
          key,
          className: "rounded-sm border border-border"
        },
        /* @__PURE__ */ React4.createElement(
          "button",
          {
            onClick: () => toggleArgExpanded(key),
            className: "flex w-full items-center justify-between bg-muted/30 p-2 text-left text-xs font-medium transition-colors hover:bg-muted/50"
          },
          /* @__PURE__ */ React4.createElement("span", { className: "font-mono" }, key),
          expandedArgs[key] ? /* @__PURE__ */ React4.createElement(
            ChevronUp2,
            {
              size: 12,
              className: "text-muted-foreground"
            }
          ) : /* @__PURE__ */ React4.createElement(
            ChevronDown2,
            {
              size: 12,
              className: "text-muted-foreground"
            }
          )
        ),
        expandedArgs[key] && /* @__PURE__ */ React4.createElement("div", { className: "border-t border-border bg-muted/20 p-2" }, /* @__PURE__ */ React4.createElement("pre", { className: "m-0 overflow-x-auto whitespace-pre-wrap break-all font-mono text-xs leading-6 text-foreground" }, typeof value === "string" ? value : JSON.stringify(value, null, 2)))
      )))), result && /* @__PURE__ */ React4.createElement("div", { className: "mt-4" }, /* @__PURE__ */ React4.createElement("h4", { className: "mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground" }, "Result"), /* @__PURE__ */ React4.createElement("pre", { className: "m-0 overflow-x-auto whitespace-pre-wrap break-all rounded-sm border border-border bg-muted/40 p-2 font-mono text-xs leading-7 text-foreground" }, typeof result === "string" ? result : JSON.stringify(result, null, 2)))))
    );
  }
);
ToolCallBox.displayName = "ToolCallBox";

// src/app/components/MarkdownContent.tsx
import React5 from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
var MarkdownContent = React5.memo(
  ({ content, className = "" }) => {
    return /* @__PURE__ */ React5.createElement(
      "div",
      {
        className: cn(
          "prose min-w-0 max-w-full overflow-hidden break-words text-sm leading-relaxed text-inherit [&_h1:first-child]:mt-0 [&_h1]:mb-4 [&_h1]:mt-6 [&_h1]:font-semibold [&_h2:first-child]:mt-0 [&_h2]:mb-4 [&_h2]:mt-6 [&_h2]:font-semibold [&_h3:first-child]:mt-0 [&_h3]:mb-4 [&_h3]:mt-6 [&_h3]:font-semibold [&_h4:first-child]:mt-0 [&_h4]:mb-4 [&_h4]:mt-6 [&_h4]:font-semibold [&_h5:first-child]:mt-0 [&_h5]:mb-4 [&_h5]:mt-6 [&_h5]:font-semibold [&_h6:first-child]:mt-0 [&_h6]:mb-4 [&_h6]:mt-6 [&_h6]:font-semibold [&_p:last-child]:mb-0 [&_p]:mb-4",
          className
        )
      },
      /* @__PURE__ */ React5.createElement(
        ReactMarkdown,
        {
          remarkPlugins: [remarkGfm],
          components: {
            code(_a) {
              var _b = _a, {
                inline,
                className: className2,
                children
              } = _b, props = __objRest(_b, [
                "inline",
                "className",
                "children"
              ]);
              const match = /language-(\w+)/.exec(className2 || "");
              return !inline && match ? /* @__PURE__ */ React5.createElement(
                SyntaxHighlighter,
                {
                  style: oneDark,
                  language: match[1],
                  PreTag: "div",
                  className: "max-w-full rounded-md text-sm",
                  wrapLines: true,
                  wrapLongLines: true,
                  lineProps: {
                    style: {
                      wordBreak: "break-all",
                      whiteSpace: "pre-wrap",
                      overflowWrap: "break-word"
                    }
                  },
                  customStyle: {
                    margin: 0,
                    maxWidth: "100%",
                    overflowX: "auto",
                    fontSize: "0.875rem"
                  }
                },
                String(children).replace(/\n$/, "")
              ) : /* @__PURE__ */ React5.createElement(
                "code",
                __spreadValues({
                  className: "bg-surface rounded-sm px-1 py-0.5 font-mono text-[0.9em]"
                }, props),
                children
              );
            },
            pre({ children }) {
              return /* @__PURE__ */ React5.createElement("div", { className: "my-4 max-w-full overflow-hidden last:mb-0" }, children);
            },
            a({
              href,
              children
            }) {
              return /* @__PURE__ */ React5.createElement(
                "a",
                {
                  href,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "text-primary no-underline hover:underline"
                },
                children
              );
            },
            blockquote({ children }) {
              return /* @__PURE__ */ React5.createElement("blockquote", { className: "text-primary/50 my-4 border-l-4 border-border pl-4 italic" }, children);
            },
            ul({ children }) {
              return /* @__PURE__ */ React5.createElement("ul", { className: "my-4 pl-6 [&>li:last-child]:mb-0 [&>li]:mb-1" }, children);
            },
            ol({ children }) {
              return /* @__PURE__ */ React5.createElement("ol", { className: "my-4 pl-6 [&>li:last-child]:mb-0 [&>li]:mb-1" }, children);
            },
            table({ children }) {
              return /* @__PURE__ */ React5.createElement("div", { className: "my-4 overflow-x-auto" }, /* @__PURE__ */ React5.createElement("table", { className: "[&_th]:bg-surface w-full border-collapse [&_td]:border [&_td]:border-border [&_td]:p-2 [&_th]:border [&_th]:border-border [&_th]:p-2 [&_th]:text-left [&_th]:font-semibold" }, children));
            }
          }
        },
        content
      )
    );
  }
);
MarkdownContent.displayName = "MarkdownContent";

// src/app/utils/utils.ts
import { clsx as clsx2 } from "clsx";
import { twMerge as twMerge2 } from "tailwind-merge";
function extractStringFromMessageContent(message) {
  return typeof message.content === "string" ? message.content : Array.isArray(message.content) ? message.content.filter(
    (c) => typeof c === "object" && c !== null && "type" in c && c.type === "text" || typeof c === "string"
  ).map(
    (c) => typeof c === "string" ? c : typeof c === "object" && c !== null && "text" in c ? c.text || "" : ""
  ).join("") : "";
}
function extractSubAgentContent(data) {
  if (typeof data === "string") {
    return data;
  }
  if (data && typeof data === "object") {
    const dataObj = data;
    if (dataObj.description && typeof dataObj.description === "string") {
      return dataObj.description;
    }
    if (dataObj.prompt && typeof dataObj.prompt === "string") {
      return dataObj.prompt;
    }
    if (dataObj.result && typeof dataObj.result === "string") {
      return dataObj.result;
    }
    return JSON.stringify(data, null, 2);
  }
  return JSON.stringify(data, null, 2);
}
function isPreparingToCallTaskTool(messages) {
  var _a;
  const lastMessage = messages[messages.length - 1];
  return lastMessage.type === "ai" && ((_a = lastMessage.tool_calls) == null ? void 0 : _a.some(
    (call) => call.name === "task"
  )) || false;
}
function getInterruptTitle(interrupt) {
  var _a, _b;
  try {
    const interruptValue = (_a = interrupt.value) == null ? void 0 : _a[0];
    return (_b = interruptValue == null ? void 0 : interruptValue.action_request.action) != null ? _b : "Unknown interrupt";
  } catch (error) {
    console.error("Error getting interrupt title:", error);
    return "Unknown interrupt";
  }
}

// src/app/components/ChatMessage.tsx
var ChatMessage = React6.memo(
  ({
    message,
    toolCalls,
    onRestartFromAIMessage,
    onRestartFromSubTask,
    debugMode,
    isLastMessage,
    isLoading,
    interrupt,
    ui,
    stream
  }) => {
    const isUser = message.type === "human";
    const isAIMessage = message.type === "ai";
    const messageContent = extractStringFromMessageContent(message);
    const hasContent = messageContent && messageContent.trim() !== "";
    const hasToolCalls = toolCalls.length > 0;
    const subAgents = useMemo2(() => {
      return toolCalls.filter((toolCall) => {
        return toolCall.name === "task" && toolCall.args["subagent_type"] && toolCall.args["subagent_type"] !== "" && toolCall.args["subagent_type"] !== null;
      }).map((toolCall) => {
        return {
          id: toolCall.id,
          name: toolCall.name,
          subAgentName: String(toolCall.args["subagent_type"] || ""),
          input: toolCall.args,
          output: toolCall.result ? { result: toolCall.result } : void 0,
          status: toolCall.status
        };
      });
    }, [toolCalls]);
    const [expandedSubAgents, setExpandedSubAgents] = useState2({});
    const isSubAgentExpanded = useCallback2(
      (id) => {
        var _a;
        return (_a = expandedSubAgents[id]) != null ? _a : true;
      },
      [expandedSubAgents]
    );
    const toggleSubAgent = useCallback2((id) => {
      setExpandedSubAgents((prev) => __spreadProps(__spreadValues({}, prev), {
        [id]: prev[id] === void 0 ? false : !prev[id]
      }));
    }, []);
    const interruptTitle = interrupt ? getInterruptTitle(interrupt) : "";
    return /* @__PURE__ */ React6.createElement(
      "div",
      {
        className: cn(
          "flex w-full max-w-full overflow-x-hidden",
          isUser && "flex-row-reverse"
        )
      },
      /* @__PURE__ */ React6.createElement(
        "div",
        {
          className: cn(
            "min-w-0 max-w-full",
            isUser ? "max-w-[70%]" : "w-full"
          )
        },
        (hasContent || debugMode) && /* @__PURE__ */ React6.createElement("div", { className: cn("relative flex items-end gap-0") }, /* @__PURE__ */ React6.createElement(
          "div",
          {
            className: cn(
              "mt-4 overflow-hidden break-words text-sm font-normal leading-[150%]",
              isUser ? "rounded-xl rounded-br-none border border-border px-3 py-2 text-foreground" : "text-primary"
            ),
            style: isUser ? { backgroundColor: "var(--color-user-message-bg)" } : void 0
          },
          isUser ? /* @__PURE__ */ React6.createElement("p", { className: "m-0 whitespace-pre-wrap break-words text-sm leading-relaxed" }, messageContent) : hasContent ? /* @__PURE__ */ React6.createElement(MarkdownContent, { content: messageContent }) : debugMode ? /* @__PURE__ */ React6.createElement("p", { className: "m-0 whitespace-nowrap text-xs italic" }, "Empty Message") : null
        ), debugMode && isAIMessage && !(isLastMessage && isLoading) && /* @__PURE__ */ React6.createElement(
          "button",
          {
            onClick: () => onRestartFromAIMessage(message),
            className: "absolute bottom-1 right-1 -scale-x-100 rounded-full bg-black/10 p-1 transition-colors duration-200 hover:bg-black/20"
          },
          /* @__PURE__ */ React6.createElement(RotateCcw, { className: "h-3 w-3 text-gray-600" })
        )),
        hasToolCalls && /* @__PURE__ */ React6.createElement("div", { className: "mt-4 flex w-full flex-col" }, toolCalls.map((toolCall, idx, arr) => {
          if (toolCall.name === "task") return null;
          const uiComponent = ui == null ? void 0 : ui.find(
            (u) => {
              var _a;
              return ((_a = u.metadata) == null ? void 0 : _a.tool_call_id) === toolCall.id;
            }
          );
          const isInterrupted = idx === arr.length - 1 && toolCall.name === interruptTitle && isLastMessage;
          return /* @__PURE__ */ React6.createElement(
            ToolCallBox,
            {
              key: toolCall.id,
              toolCall,
              uiComponent,
              stream,
              isInterrupted
            }
          );
        })),
        !isUser && subAgents.length > 0 && /* @__PURE__ */ React6.createElement("div", { className: "flex w-fit max-w-full flex-col gap-4" }, subAgents.map((subAgent) => /* @__PURE__ */ React6.createElement(
          "div",
          {
            key: subAgent.id,
            className: "flex w-full flex-col gap-2"
          },
          /* @__PURE__ */ React6.createElement("div", { className: "flex items-end gap-2" }, /* @__PURE__ */ React6.createElement("div", { className: "w-[calc(100%-100px)]" }, /* @__PURE__ */ React6.createElement(
            SubAgentIndicator,
            {
              subAgent,
              onClick: () => toggleSubAgent(subAgent.id),
              isExpanded: isSubAgentExpanded(subAgent.id)
            }
          )), /* @__PURE__ */ React6.createElement("div", { className: "relative h-full min-h-[40px] w-[72px] flex-shrink-0" }, debugMode && subAgent.status === "completed" && /* @__PURE__ */ React6.createElement(
            "button",
            {
              onClick: () => onRestartFromSubTask(subAgent.id),
              className: "absolute bottom-1 right-1 -scale-x-100 rounded-full bg-black/10 p-1 transition-colors duration-200 hover:bg-black/20"
            },
            /* @__PURE__ */ React6.createElement(RotateCcw, { className: "h-3 w-3 text-gray-600" })
          ))),
          isSubAgentExpanded(subAgent.id) && /* @__PURE__ */ React6.createElement("div", { className: "w-full max-w-full" }, /* @__PURE__ */ React6.createElement("div", { className: "bg-surface border-border-light rounded-md border p-4" }, /* @__PURE__ */ React6.createElement("h4", { className: "text-primary/70 mb-2 text-xs font-semibold uppercase tracking-wider" }, "Input"), /* @__PURE__ */ React6.createElement("div", { className: "mb-4" }, /* @__PURE__ */ React6.createElement(
            MarkdownContent,
            {
              content: extractSubAgentContent(subAgent.input)
            }
          )), subAgent.output && /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement("h4", { className: "text-primary/70 mb-2 text-xs font-semibold uppercase tracking-wider" }, "Output"), /* @__PURE__ */ React6.createElement(
            MarkdownContent,
            {
              content: extractSubAgentContent(subAgent.output)
            }
          ))))
        )))
      )
    );
  }
);
ChatMessage.displayName = "ChatMessage";

// src/components/ChatInterface.tsx
import { v4 as uuidv42 } from "uuid";

// src/providers/ChatProvider.tsx
import { createContext as createContext2, useContext as useContext2 } from "react";

// src/app/hooks/useChat.ts
import { useCallback as useCallback3 } from "react";
import { useStream } from "@langchain/langgraph-sdk/react";
import { v4 as uuidv4 } from "uuid";

// src/providers/ClientProvider.tsx
import { createContext, useContext, useMemo as useMemo3 } from "react";
import { Client } from "@langchain/langgraph-sdk";
var ClientContext = createContext(null);
function ClientProvider({
  children,
  deploymentUrl,
  apiKey
}) {
  const client = useMemo3(() => {
    return new Client({
      apiUrl: deploymentUrl,
      defaultHeaders: {
        "Content-Type": "application/json",
        "X-Api-Key": apiKey
      }
    });
  }, [deploymentUrl, apiKey]);
  const value = useMemo3(() => ({ client }), [client]);
  return /* @__PURE__ */ React.createElement(ClientContext.Provider, { value }, children);
}
function useClient() {
  const context = useContext(ClientContext);
  if (!context) {
    throw new Error("useClient must be used within a ClientProvider");
  }
  return context.client;
}

// src/app/hooks/useChat.ts
import { useQueryState } from "nuqs";
function useChat({
  activeAssistant,
  onHistoryRevalidate,
  thread
}) {
  var _a, _b;
  const [threadId, setThreadId] = useQueryState("threadId");
  const client = useClient();
  const stream = useStream({
    assistantId: (activeAssistant == null ? void 0 : activeAssistant.assistant_id) || "",
    client: client != null ? client : void 0,
    reconnectOnMount: true,
    threadId: threadId != null ? threadId : null,
    onThreadId: setThreadId,
    defaultHeaders: { "x-auth-scheme": "langsmith" },
    // Revalidate thread list when stream finishes, errors, or creates new thread
    onFinish: onHistoryRevalidate,
    onError: onHistoryRevalidate,
    onCreated: onHistoryRevalidate,
    experimental_thread: thread
  });
  const sendMessage = useCallback3(
    (content) => {
      var _a2;
      const newMessage = { id: uuidv4(), type: "human", content };
      stream.submit(
        { messages: [newMessage] },
        {
          optimisticValues: (prev) => {
            var _a3;
            return {
              messages: [...(_a3 = prev.messages) != null ? _a3 : [], newMessage]
            };
          },
          config: __spreadProps(__spreadValues({}, (_a2 = activeAssistant == null ? void 0 : activeAssistant.config) != null ? _a2 : {}), { recursion_limit: 100 })
        }
      );
      onHistoryRevalidate == null ? void 0 : onHistoryRevalidate();
    },
    [stream, activeAssistant == null ? void 0 : activeAssistant.config, onHistoryRevalidate]
  );
  const runSingleStep = useCallback3(
    (messages, checkpoint, isRerunningSubagent, optimisticMessages) => {
      if (checkpoint) {
        stream.submit(void 0, __spreadValues(__spreadProps(__spreadValues({}, optimisticMessages ? { optimisticValues: { messages: optimisticMessages } } : {}), {
          config: activeAssistant == null ? void 0 : activeAssistant.config,
          checkpoint
        }), isRerunningSubagent ? { interruptAfter: ["tools"] } : { interruptBefore: ["tools"] }));
      } else {
        stream.submit(
          { messages },
          { config: activeAssistant == null ? void 0 : activeAssistant.config, interruptBefore: ["tools"] }
        );
      }
    },
    [stream, activeAssistant == null ? void 0 : activeAssistant.config]
  );
  const setFiles = useCallback3(
    async (files) => {
      if (!threadId) return;
      await client.threads.updateState(threadId, { values: { files } });
    },
    [client, threadId]
  );
  const continueStream = useCallback3(
    (hasTaskToolCall) => {
      stream.submit(void 0, __spreadValues({
        config: __spreadProps(__spreadValues({}, (activeAssistant == null ? void 0 : activeAssistant.config) || {}), {
          recursion_limit: 100
        })
      }, hasTaskToolCall ? { interruptAfter: ["tools"] } : { interruptBefore: ["tools"] }));
      onHistoryRevalidate == null ? void 0 : onHistoryRevalidate();
    },
    [stream, activeAssistant == null ? void 0 : activeAssistant.config, onHistoryRevalidate]
  );
  const sendHumanResponse = useCallback3(
    (response) => {
      stream.submit(null, { command: { resume: response } });
      onHistoryRevalidate == null ? void 0 : onHistoryRevalidate();
    },
    [stream, onHistoryRevalidate]
  );
  const markCurrentThreadAsResolved = useCallback3(() => {
    stream.submit(null, { command: { goto: "__end__", update: null } });
    onHistoryRevalidate == null ? void 0 : onHistoryRevalidate();
  }, [stream, onHistoryRevalidate]);
  const stopStream = useCallback3(() => {
    stream.stop();
  }, [stream]);
  return {
    stream,
    todos: (_a = stream.values.todos) != null ? _a : [],
    files: (_b = stream.values.files) != null ? _b : {},
    email: stream.values.email,
    ui: stream.values.ui,
    setFiles,
    messages: stream.messages,
    isLoading: stream.isLoading,
    isThreadLoading: stream.isThreadLoading,
    interrupt: stream.interrupt,
    getMessagesMetadata: stream.getMessagesMetadata,
    sendMessage,
    runSingleStep,
    continueStream,
    stopStream,
    sendHumanResponse,
    markCurrentThreadAsResolved
  };
}

// src/providers/ChatProvider.tsx
function ChatProvider({
  children,
  activeAssistant,
  onHistoryRevalidate,
  thread
}) {
  const chat = useChat({ activeAssistant, onHistoryRevalidate, thread });
  return /* @__PURE__ */ React.createElement(ChatContext.Provider, { value: chat }, children);
}
var ChatContext = createContext2(
  void 0
);
function useChatContext() {
  const context = useContext2(ChatContext);
  if (context === void 0) {
    throw new Error("useChatContext must be used within a ChatProvider");
  }
  return context;
}

// src/components/ChatInterface.tsx
import { useQueryState as useQueryState2 } from "nuqs";
import { useStickToBottom } from "use-stick-to-bottom";

// src/app/components/TasksFilesSidebar.tsx
import React12, {
  useMemo as useMemo5,
  useCallback as useCallback5,
  useState as useState4,
  useEffect as useEffect3,
  useRef
} from "react";
import {
  FileText as FileText2,
  CheckCircle,
  Circle,
  Clock,
  ChevronDown as ChevronDown3
} from "lucide-react";

// src/components/ui/scroll-area.tsx
import * as React7 from "react";
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
function ScrollArea(_a) {
  var _b = _a, {
    className,
    children
  } = _b, props = __objRest(_b, [
    "className",
    "children"
  ]);
  return /* @__PURE__ */ React7.createElement(
    ScrollAreaPrimitive.Root,
    __spreadValues({
      "data-slot": "scroll-area",
      className: cn("relative", className)
    }, props),
    /* @__PURE__ */ React7.createElement(
      ScrollAreaPrimitive.Viewport,
      {
        "data-slot": "scroll-area-viewport",
        className: "size-full rounded-[inherit] outline-none transition-[color,box-shadow] focus-visible:outline-1 focus-visible:ring-[3px] focus-visible:ring-ring/50"
      },
      children
    ),
    /* @__PURE__ */ React7.createElement(ScrollBar, null),
    /* @__PURE__ */ React7.createElement(ScrollAreaPrimitive.Corner, null)
  );
}
function ScrollBar(_a) {
  var _b = _a, {
    className,
    orientation = "vertical"
  } = _b, props = __objRest(_b, [
    "className",
    "orientation"
  ]);
  return /* @__PURE__ */ React7.createElement(
    ScrollAreaPrimitive.ScrollAreaScrollbar,
    __spreadValues({
      "data-slot": "scroll-area-scrollbar",
      orientation,
      className: cn(
        "flex touch-none select-none p-px transition-colors",
        orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent",
        orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent",
        className
      )
    }, props),
    /* @__PURE__ */ React7.createElement(
      ScrollAreaPrimitive.ScrollAreaThumb,
      {
        "data-slot": "scroll-area-thumb",
        className: "relative flex-1 rounded-full bg-border"
      }
    )
  );
}

// src/app/components/FileViewDialog.tsx
import React11, { useMemo as useMemo4, useCallback as useCallback4, useState as useState3, useEffect as useEffect2 } from "react";
import { FileText, Copy, Download, Edit, Save, X, Loader2 as Loader22 } from "lucide-react";

// src/components/ui/dialog.tsx
import * as React8 from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";
function Dialog(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ React8.createElement(
    DialogPrimitive.Root,
    __spreadValues({
      "data-slot": "dialog"
    }, props)
  );
}
function DialogPortal(_a) {
  var props = __objRest(_a, []);
  return /* @__PURE__ */ React8.createElement(
    DialogPrimitive.Portal,
    __spreadValues({
      "data-slot": "dialog-portal"
    }, props)
  );
}
function DialogOverlay(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React8.createElement(
    DialogPrimitive.Overlay,
    __spreadValues({
      "data-slot": "dialog-overlay",
      className: cn(
        "fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
        className
      )
    }, props)
  );
}
function DialogContent(_a) {
  var _b = _a, {
    className,
    children,
    showCloseButton = true
  } = _b, props = __objRest(_b, [
    "className",
    "children",
    "showCloseButton"
  ]);
  return /* @__PURE__ */ React8.createElement(DialogPortal, { "data-slot": "dialog-portal" }, /* @__PURE__ */ React8.createElement(DialogOverlay, null), /* @__PURE__ */ React8.createElement(
    DialogPrimitive.Content,
    __spreadValues({
      "data-slot": "dialog-content",
      className: cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:max-w-lg",
        className
      )
    }, props),
    children,
    showCloseButton && /* @__PURE__ */ React8.createElement(
      DialogPrimitive.Close,
      {
        "data-slot": "dialog-close",
        className: "focus:outline-hidden absolute right-4 top-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0"
      },
      /* @__PURE__ */ React8.createElement(XIcon, null),
      /* @__PURE__ */ React8.createElement("span", { className: "sr-only" }, "Close")
    )
  ));
}
function DialogHeader(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React8.createElement(
    "div",
    __spreadValues({
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className)
    }, props)
  );
}
function DialogFooter(_a) {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React8.createElement(
    "div",
    __spreadValues({
      "data-slot": "dialog-footer",
      className: cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className
      )
    }, props)
  );
}
function DialogTitle(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React8.createElement(
    DialogPrimitive.Title,
    __spreadValues({
      "data-slot": "dialog-title",
      className: cn("text-lg font-semibold leading-none", className)
    }, props)
  );
}
function DialogDescription(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React8.createElement(
    DialogPrimitive.Description,
    __spreadValues({
      "data-slot": "dialog-description",
      className: cn("text-sm text-muted-foreground", className)
    }, props)
  );
}

// src/components/ui/input.tsx
import * as React9 from "react";
function Input(_a) {
  var _b = _a, { className, type } = _b, props = __objRest(_b, ["className", "type"]);
  return /* @__PURE__ */ React9.createElement(
    "input",
    __spreadValues({
      type,
      "data-slot": "input",
      className: cn(
        "flex h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-xs outline-none transition-[color,box-shadow] selection:bg-blue-200 selection:text-gray-900 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30 dark:selection:bg-blue-600 dark:selection:text-white md:text-sm",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      )
    }, props)
  );
}

// src/components/ui/textarea.tsx
import * as React10 from "react";
var Textarea = React10.forwardRef(
  (_a, ref) => {
    var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
    return /* @__PURE__ */ React10.createElement(
      "textarea",
      __spreadValues({
        className: cn(
          "flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
          className
        ),
        ref
      }, props)
    );
  }
);
Textarea.displayName = "Textarea";

// src/app/components/FileViewDialog.tsx
import { Prism as SyntaxHighlighter2 } from "react-syntax-highlighter";
import { oneDark as oneDark2 } from "react-syntax-highlighter/dist/esm/styles/prism";
import { toast } from "sonner";
import useSWRMutation from "swr/mutation";
var LANGUAGE_MAP = {
  js: "javascript",
  jsx: "javascript",
  ts: "typescript",
  tsx: "typescript",
  py: "python",
  rb: "ruby",
  go: "go",
  rs: "rust",
  java: "java",
  cpp: "cpp",
  c: "c",
  cs: "csharp",
  php: "php",
  swift: "swift",
  kt: "kotlin",
  scala: "scala",
  sh: "bash",
  bash: "bash",
  zsh: "bash",
  json: "json",
  xml: "xml",
  html: "html",
  css: "css",
  scss: "scss",
  sass: "sass",
  less: "less",
  sql: "sql",
  yaml: "yaml",
  yml: "yaml",
  toml: "toml",
  ini: "ini",
  dockerfile: "dockerfile",
  makefile: "makefile"
};
var FileViewDialog = React11.memo(({ file, onSaveFile, onClose, editDisabled }) => {
  const [isEditingMode, setIsEditingMode] = useState3(file === null);
  const [fileName, setFileName] = useState3(String((file == null ? void 0 : file.path) || ""));
  const [fileContent, setFileContent] = useState3(String((file == null ? void 0 : file.content) || ""));
  const fileUpdate = useSWRMutation(
    { kind: "files-update", fileName, fileContent },
    async ({ fileName: fileName2, fileContent: fileContent2 }) => {
      if (!fileName2 || !fileContent2) return;
      return await onSaveFile(fileName2, fileContent2);
    },
    {
      onSuccess: () => setIsEditingMode(false),
      onError: (error) => toast.error(`Failed to save file: ${error}`)
    }
  );
  useEffect2(() => {
    setFileName(String((file == null ? void 0 : file.path) || ""));
    setFileContent(String((file == null ? void 0 : file.content) || ""));
    setIsEditingMode(file === null);
  }, [file]);
  const fileExtension = useMemo4(() => {
    var _a;
    const fileNameStr = String(fileName || "");
    return ((_a = fileNameStr.split(".").pop()) == null ? void 0 : _a.toLowerCase()) || "";
  }, [fileName]);
  const isMarkdown = useMemo4(() => {
    return fileExtension === "md" || fileExtension === "markdown";
  }, [fileExtension]);
  const language = useMemo4(() => {
    return LANGUAGE_MAP[fileExtension] || "text";
  }, [fileExtension]);
  const handleCopy = useCallback4(() => {
    if (fileContent) {
      navigator.clipboard.writeText(fileContent);
    }
  }, [fileContent]);
  const handleDownload = useCallback4(() => {
    if (fileContent && fileName) {
      const blob = new Blob([fileContent], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  }, [fileContent, fileName]);
  const handleEdit = useCallback4(() => {
    setIsEditingMode(true);
  }, []);
  const handleCancel = useCallback4(() => {
    if (file === null) {
      onClose();
    } else {
      setFileName(String(file.path));
      setFileContent(String(file.content));
      setIsEditingMode(false);
    }
  }, [file, onClose]);
  const fileNameIsValid = useMemo4(() => {
    return fileName.trim() !== "" && !fileName.includes("/") && !fileName.includes(" ");
  }, [fileName]);
  return /* @__PURE__ */ React11.createElement(
    Dialog,
    {
      open: true,
      onOpenChange: onClose
    },
    /* @__PURE__ */ React11.createElement(DialogContent, { className: "flex h-[80vh] max-h-[80vh] min-w-[60vw] flex-col p-6" }, /* @__PURE__ */ React11.createElement(DialogTitle, { className: "sr-only" }, (file == null ? void 0 : file.path) || "New File"), /* @__PURE__ */ React11.createElement("div", { className: "mb-4 flex items-center justify-between border-b border-border pb-4" }, /* @__PURE__ */ React11.createElement("div", { className: "flex min-w-0 items-center gap-2" }, /* @__PURE__ */ React11.createElement(FileText, { className: "text-primary/50 h-5 w-5 shrink-0" }), isEditingMode && file === null ? /* @__PURE__ */ React11.createElement(
      Input,
      {
        value: fileName,
        onChange: (e) => setFileName(e.target.value),
        placeholder: "Enter filename...",
        className: "text-base font-medium",
        "aria-invalid": !fileNameIsValid
      }
    ) : /* @__PURE__ */ React11.createElement("span", { className: "overflow-hidden text-ellipsis whitespace-nowrap text-base font-medium text-primary" }, file == null ? void 0 : file.path)), /* @__PURE__ */ React11.createElement("div", { className: "flex shrink-0 items-center gap-1" }, !isEditingMode && /* @__PURE__ */ React11.createElement(React11.Fragment, null, /* @__PURE__ */ React11.createElement(
      Button,
      {
        onClick: handleEdit,
        variant: "ghost",
        size: "sm",
        className: "h-8 px-2",
        disabled: editDisabled
      },
      /* @__PURE__ */ React11.createElement(
        Edit,
        {
          size: 16,
          className: "mr-1"
        }
      ),
      "Edit"
    ), /* @__PURE__ */ React11.createElement(
      Button,
      {
        onClick: handleCopy,
        variant: "ghost",
        size: "sm",
        className: "h-8 px-2"
      },
      /* @__PURE__ */ React11.createElement(
        Copy,
        {
          size: 16,
          className: "mr-1"
        }
      ),
      "Copy"
    ), /* @__PURE__ */ React11.createElement(
      Button,
      {
        onClick: handleDownload,
        variant: "ghost",
        size: "sm",
        className: "h-8 px-2"
      },
      /* @__PURE__ */ React11.createElement(
        Download,
        {
          size: 16,
          className: "mr-1"
        }
      ),
      "Download"
    )))), /* @__PURE__ */ React11.createElement("div", { className: "min-h-0 flex-1 overflow-hidden" }, isEditingMode ? /* @__PURE__ */ React11.createElement(
      Textarea,
      {
        value: fileContent,
        onChange: (e) => setFileContent(e.target.value),
        placeholder: "Enter file content...",
        className: "h-full min-h-[400px] resize-none font-mono text-sm"
      }
    ) : /* @__PURE__ */ React11.createElement(ScrollArea, { className: "bg-surface h-full rounded-md" }, /* @__PURE__ */ React11.createElement("div", { className: "p-4" }, fileContent ? isMarkdown ? /* @__PURE__ */ React11.createElement("div", { className: "rounded-md p-6" }, /* @__PURE__ */ React11.createElement(MarkdownContent, { content: fileContent })) : /* @__PURE__ */ React11.createElement(
      SyntaxHighlighter2,
      {
        language,
        style: oneDark2,
        customStyle: {
          margin: 0,
          borderRadius: "0.5rem",
          fontSize: "0.875rem"
        },
        showLineNumbers: true,
        wrapLines: true,
        lineProps: {
          style: {
            whiteSpace: "pre-wrap"
          }
        }
      },
      fileContent
    ) : /* @__PURE__ */ React11.createElement("div", { className: "flex items-center justify-center p-12" }, /* @__PURE__ */ React11.createElement("p", { className: "text-sm text-muted-foreground" }, "File is empty"))))), isEditingMode && /* @__PURE__ */ React11.createElement("div", { className: "mt-4 flex justify-end gap-2 border-t border-border pt-4" }, /* @__PURE__ */ React11.createElement(
      Button,
      {
        onClick: handleCancel,
        variant: "outline",
        size: "sm"
      },
      /* @__PURE__ */ React11.createElement(
        X,
        {
          size: 16,
          className: "mr-1"
        }
      ),
      "Cancel"
    ), /* @__PURE__ */ React11.createElement(
      Button,
      {
        onClick: () => fileUpdate.trigger(),
        size: "sm",
        disabled: fileUpdate.isMutating || !fileName.trim() || !fileContent.trim() || !fileNameIsValid
      },
      fileUpdate.isMutating ? /* @__PURE__ */ React11.createElement(
        Loader22,
        {
          size: 16,
          className: "mr-1 animate-spin"
        }
      ) : /* @__PURE__ */ React11.createElement(
        Save,
        {
          size: 16,
          className: "mr-1"
        }
      ),
      "Save"
    )))
  );
});
FileViewDialog.displayName = "FileViewDialog";

// src/app/components/TasksFilesSidebar.tsx
function FilesPopover({
  files,
  setFiles,
  editDisabled
}) {
  const [selectedFile, setSelectedFile] = useState4(null);
  const handleSaveFile = useCallback5(
    async (fileName, content) => {
      await setFiles(__spreadProps(__spreadValues({}, files), { [fileName]: content }));
      setSelectedFile({ path: fileName, content });
    },
    [files, setFiles]
  );
  return /* @__PURE__ */ React12.createElement(React12.Fragment, null, Object.keys(files).length === 0 ? /* @__PURE__ */ React12.createElement("div", { className: "flex h-full items-center justify-center p-4 text-center" }, /* @__PURE__ */ React12.createElement("p", { className: "text-xs text-muted-foreground" }, "No files created yet")) : /* @__PURE__ */ React12.createElement("div", { className: "grid grid-cols-[repeat(auto-fill,minmax(256px,1fr))] gap-2" }, Object.keys(files).map((file) => {
    const filePath = String(file);
    const rawContent = files[file];
    let fileContent;
    if (typeof rawContent === "object" && rawContent !== null && "content" in rawContent) {
      const contentArray = rawContent.content;
      if (Array.isArray(contentArray)) {
        fileContent = contentArray.join("\n");
      } else {
        fileContent = String(contentArray || "");
      }
    } else {
      fileContent = String(rawContent || "");
    }
    return /* @__PURE__ */ React12.createElement(
      "button",
      {
        key: filePath,
        type: "button",
        onClick: () => setSelectedFile({ path: filePath, content: fileContent }),
        className: "cursor-pointer space-y-1 truncate rounded-md border border-border px-2 py-3 shadow-sm transition-colors",
        style: {
          backgroundColor: "var(--color-file-button)"
        },
        onMouseEnter: (e) => {
          e.currentTarget.style.backgroundColor = "var(--color-file-button-hover)";
        },
        onMouseLeave: (e) => {
          e.currentTarget.style.backgroundColor = "var(--color-file-button)";
        }
      },
      /* @__PURE__ */ React12.createElement(
        FileText2,
        {
          size: 24,
          className: "mx-auto text-muted-foreground"
        }
      ),
      /* @__PURE__ */ React12.createElement("span", { className: "mx-auto block w-full truncate break-words text-center text-sm leading-relaxed text-foreground" }, filePath)
    );
  })), selectedFile && /* @__PURE__ */ React12.createElement(
    FileViewDialog,
    {
      file: selectedFile,
      onSaveFile: handleSaveFile,
      onClose: () => setSelectedFile(null),
      editDisabled
    }
  ));
}
var TasksFilesSidebar = React12.memo(({ todos, files, setFiles }) => {
  const { isLoading, interrupt } = useChatContext();
  const [tasksOpen, setTasksOpen] = useState4(false);
  const [filesOpen, setFilesOpen] = useState4(false);
  const prevTodosCount = useRef(todos.length);
  const prevFilesCount = useRef(Object.keys(files).length);
  useEffect3(() => {
    if (prevTodosCount.current === 0 && todos.length > 0) {
      setTasksOpen(true);
    }
    prevTodosCount.current = todos.length;
  }, [todos.length]);
  const filesCount = Object.keys(files).length;
  useEffect3(() => {
    if (prevFilesCount.current === 0 && filesCount > 0) {
      setFilesOpen(true);
    }
    prevFilesCount.current = filesCount;
  }, [filesCount]);
  const getStatusIcon2 = useCallback5((status) => {
    switch (status) {
      case "completed":
        return /* @__PURE__ */ React12.createElement(
          CheckCircle,
          {
            size: 12,
            className: "text-success/80"
          }
        );
      case "in_progress":
        return /* @__PURE__ */ React12.createElement(
          Clock,
          {
            size: 12,
            className: "text-warning/80"
          }
        );
      default:
        return /* @__PURE__ */ React12.createElement(
          Circle,
          {
            size: 10,
            className: "text-tertiary/70"
          }
        );
    }
  }, []);
  const groupedTodos = useMemo5(() => {
    return {
      pending: todos.filter((t) => t.status === "pending"),
      in_progress: todos.filter((t) => t.status === "in_progress"),
      completed: todos.filter((t) => t.status === "completed")
    };
  }, [todos]);
  const groupedLabels = {
    pending: "Pending",
    in_progress: "In Progress",
    completed: "Completed"
  };
  return /* @__PURE__ */ React12.createElement("div", { className: "min-h-0 w-full flex-1" }, /* @__PURE__ */ React12.createElement("div", { className: "font-inter flex h-full w-full flex-col p-0" }, /* @__PURE__ */ React12.createElement("div", { className: "flex min-h-0 flex-1 flex-col gap-2 overflow-hidden" }, /* @__PURE__ */ React12.createElement("div", { className: "flex items-center justify-between px-3 pb-1.5 pt-2" }, /* @__PURE__ */ React12.createElement("span", { className: "text-xs font-semibold tracking-wide text-zinc-600" }, "AGENT TASKS"), /* @__PURE__ */ React12.createElement(
    "button",
    {
      onClick: () => setTasksOpen((v) => !v),
      className: cn(
        "flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground transition-transform duration-200 hover:bg-muted",
        tasksOpen ? "rotate-180" : "rotate-0"
      ),
      "aria-label": "Toggle tasks panel"
    },
    /* @__PURE__ */ React12.createElement(ChevronDown3, { size: 14 })
  )), tasksOpen && /* @__PURE__ */ React12.createElement("div", { className: "bg-muted-secondary rounded-xl px-3 pb-2" }, /* @__PURE__ */ React12.createElement(ScrollArea, { className: "h-full" }, todos.length === 0 ? /* @__PURE__ */ React12.createElement("div", { className: "flex h-full items-center justify-center p-4 text-center" }, /* @__PURE__ */ React12.createElement("p", { className: "text-xs text-muted-foreground" }, "No tasks created yet")) : /* @__PURE__ */ React12.createElement("div", { className: "ml-1 p-0.5" }, Object.entries(groupedTodos).map(([status, todos2]) => /* @__PURE__ */ React12.createElement("div", { className: "mb-4" }, /* @__PURE__ */ React12.createElement("h3", { className: "mb-1 text-[10px] font-semibold uppercase tracking-wider text-tertiary" }, groupedLabels[status]), todos2.map((todo, index) => /* @__PURE__ */ React12.createElement(
    "div",
    {
      key: `${status}_${todo.id}_${index}`,
      className: "mb-1.5 flex items-start gap-2 rounded-sm p-1 text-sm"
    },
    getStatusIcon2(todo.status),
    /* @__PURE__ */ React12.createElement("span", { className: "flex-1 break-words leading-relaxed text-inherit" }, todo.content)
  ))))))), /* @__PURE__ */ React12.createElement("div", { className: "flex items-center justify-between px-3 pb-1.5 pt-2" }, /* @__PURE__ */ React12.createElement("span", { className: "text-xs font-semibold tracking-wide text-zinc-600" }, "FILE SYSTEM"), /* @__PURE__ */ React12.createElement(
    "button",
    {
      onClick: () => setFilesOpen((v) => !v),
      className: cn(
        "flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground transition-transform duration-200 hover:bg-muted",
        filesOpen ? "rotate-180" : "rotate-0"
      ),
      "aria-label": "Toggle files panel"
    },
    /* @__PURE__ */ React12.createElement(ChevronDown3, { size: 14 })
  )), filesOpen && /* @__PURE__ */ React12.createElement(
    FilesPopover,
    {
      files,
      setFiles,
      editDisabled: isLoading === true || interrupt !== void 0
    }
  ))));
});
TasksFilesSidebar.displayName = "TasksFilesSidebar";

// src/components/ChatInterface.tsx
var getStatusIcon = (status, className) => {
  switch (status) {
    case "completed":
      return /* @__PURE__ */ React13.createElement(
        CheckCircle2,
        {
          size: 16,
          className: cn("text-success/80", className)
        }
      );
    case "in_progress":
      return /* @__PURE__ */ React13.createElement(
        Clock2,
        {
          size: 16,
          className: cn("text-warning/80", className)
        }
      );
    default:
      return /* @__PURE__ */ React13.createElement(
        Circle2,
        {
          size: 16,
          className: cn("text-tertiary/70", className)
        }
      );
  }
};
var ChatInterface = React13.memo(
  ({
    assistant,
    debugMode,
    view,
    onViewChange,
    onInput,
    controls,
    banner,
    hideInternalToggle,
    skeleton
  }) => {
    const [threadId] = useQueryState2("threadId");
    const [agentId] = useQueryState2("agentId");
    const [metaOpen, setMetaOpen] = useState5(null);
    const tasksContainerRef = useRef2(null);
    const [isWorkflowView, setIsWorkflowView] = useState5(false);
    const textareaRef = useRef2(null);
    const isControlledView = typeof view !== "undefined";
    const workflowView = isControlledView ? view === "workflow" : isWorkflowView;
    useEffect4(() => {
      const timeout = setTimeout(() => {
        var _a;
        return void ((_a = textareaRef.current) == null ? void 0 : _a.focus());
      });
      return () => clearTimeout(timeout);
    }, [threadId, agentId]);
    const setView = useCallback6(
      (view2) => {
        onViewChange == null ? void 0 : onViewChange(view2);
        if (!isControlledView) {
          setIsWorkflowView(view2 === "workflow");
        }
      },
      [onViewChange, isControlledView]
    );
    const [input, _setInput] = useState5("");
    const { scrollRef, contentRef } = useStickToBottom();
    const inputCallbackRef = useRef2(onInput);
    inputCallbackRef.current = onInput;
    const setInput = useCallback6(
      (value) => {
        var _a;
        _setInput(value);
        (_a = inputCallbackRef.current) == null ? void 0 : _a.call(inputCallbackRef, value);
      },
      [inputCallbackRef]
    );
    const {
      stream,
      messages,
      todos,
      files,
      ui,
      setFiles,
      isLoading,
      isThreadLoading,
      interrupt,
      getMessagesMetadata,
      sendMessage,
      runSingleStep,
      continueStream,
      stopStream
    } = useChatContext();
    const submitDisabled = isLoading || !assistant;
    const handleSubmit = useCallback6(
      (e) => {
        if (e) {
          e.preventDefault();
        }
        if (submitDisabled) return;
        const messageText = input.trim();
        if (!messageText || isLoading) return;
        if (debugMode) {
          runSingleStep([
            {
              id: uuidv42(),
              type: "human",
              content: messageText
            }
          ]);
        } else {
          sendMessage(messageText);
        }
        setInput("");
      },
      [
        input,
        isLoading,
        sendMessage,
        debugMode,
        setInput,
        runSingleStep,
        submitDisabled
      ]
    );
    const handleKeyDown = useCallback6(
      (e) => {
        if (submitDisabled) return;
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          handleSubmit();
        }
      },
      [handleSubmit, submitDisabled]
    );
    const handleContinue = useCallback6(() => {
      const preparingToCallTaskTool = isPreparingToCallTaskTool(messages);
      continueStream(preparingToCallTaskTool);
    }, [continueStream, messages]);
    const handleRestartFromAIMessage = useCallback6(
      (message) => {
        var _a;
        if (!debugMode) return;
        const meta = getMessagesMetadata(message);
        const { parent_checkpoint: parentCheckpoint } = (_a = meta == null ? void 0 : meta.firstSeenState) != null ? _a : {};
        const msgIndex = messages.findIndex((m) => m.id === message.id);
        runSingleStep(
          [],
          parentCheckpoint != null ? parentCheckpoint : void 0,
          false,
          messages.slice(0, msgIndex)
        );
      },
      [debugMode, runSingleStep, messages, getMessagesMetadata]
    );
    const handleRestartFromSubTask = useCallback6(
      (toolCallId) => {
        var _a;
        if (!debugMode) return;
        const msgIndex = messages.findIndex(
          (m) => m.type === "tool" && m.tool_call_id === toolCallId
        );
        const meta = getMessagesMetadata(messages[msgIndex]);
        const { parent_checkpoint: parentCheckpoint } = (_a = meta == null ? void 0 : meta.firstSeenState) != null ? _a : {};
        runSingleStep(
          [],
          parentCheckpoint != null ? parentCheckpoint : void 0,
          true,
          messages.slice(0, msgIndex)
        );
      },
      [debugMode, runSingleStep, messages, getMessagesMetadata]
    );
    const processedMessages = useMemo6(() => {
      const messageMap = /* @__PURE__ */ new Map();
      messages.forEach((message) => {
        var _a;
        if (message.type === "ai") {
          const toolCallsInMessage = [];
          if (((_a = message.additional_kwargs) == null ? void 0 : _a.tool_calls) && Array.isArray(message.additional_kwargs.tool_calls)) {
            toolCallsInMessage.push(...message.additional_kwargs.tool_calls);
          } else if (message.tool_calls && Array.isArray(message.tool_calls)) {
            toolCallsInMessage.push(
              ...message.tool_calls.filter(
                (toolCall) => toolCall.name !== ""
              )
            );
          } else if (Array.isArray(message.content)) {
            const toolUseBlocks = message.content.filter(
              (block) => block.type === "tool_use"
            );
            toolCallsInMessage.push(...toolUseBlocks);
          }
          const toolCallsWithStatus = toolCallsInMessage.map(
            (toolCall) => {
              var _a2, _b;
              const name = ((_a2 = toolCall.function) == null ? void 0 : _a2.name) || toolCall.name || toolCall.type || "unknown";
              const args = ((_b = toolCall.function) == null ? void 0 : _b.arguments) || toolCall.args || toolCall.input || {};
              return {
                id: toolCall.id || `tool-${Math.random()}`,
                name,
                args,
                status: interrupt ? "interrupted" : "pending"
              };
            }
          );
          messageMap.set(message.id, {
            message,
            toolCalls: toolCallsWithStatus
          });
        } else if (message.type === "tool") {
          const toolCallId = message.tool_call_id;
          if (!toolCallId) {
            return;
          }
          for (const [, data] of messageMap.entries()) {
            const toolCallIndex = data.toolCalls.findIndex(
              (tc) => tc.id === toolCallId
            );
            if (toolCallIndex === -1) {
              continue;
            }
            data.toolCalls[toolCallIndex] = __spreadProps(__spreadValues({}, data.toolCalls[toolCallIndex]), {
              status: "completed",
              result: extractStringFromMessageContent(message)
            });
            break;
          }
        } else if (message.type === "human") {
          messageMap.set(message.id, {
            message,
            toolCalls: []
          });
        }
      });
      const processedArray = Array.from(messageMap.values());
      return processedArray.map((data, index) => {
        const prevMessage = index > 0 ? processedArray[index - 1].message : null;
        return __spreadProps(__spreadValues({}, data), {
          showAvatar: data.message.type !== (prevMessage == null ? void 0 : prevMessage.type)
        });
      });
    }, [messages, interrupt]);
    const toggle = !hideInternalToggle && /* @__PURE__ */ React13.createElement("div", { className: "flex w-full justify-center" }, /* @__PURE__ */ React13.createElement("div", { className: "flex h-[24px] w-[134px] items-center gap-0 overflow-hidden rounded border border-[#D1D1D6] bg-white p-[3px] text-[12px] shadow-sm" }, /* @__PURE__ */ React13.createElement(
      "button",
      {
        type: "button",
        onClick: () => setView("chat"),
        className: cn(
          "flex h-full flex-1 items-center justify-center truncate rounded p-[3px]",
          { "bg-[#F4F3FF]": !workflowView }
        )
      },
      "Chat"
    ), /* @__PURE__ */ React13.createElement(
      "button",
      {
        type: "button",
        onClick: () => setView("workflow"),
        className: cn(
          "flex h-full flex-1 items-center justify-center truncate rounded p-[3px]",
          { "bg-[#F4F3FF]": workflowView }
        )
      },
      "Workflow"
    )));
    if (isWorkflowView) {
      return /* @__PURE__ */ React13.createElement("div", { className: "flex h-full w-full flex-col font-sans" }, toggle, /* @__PURE__ */ React13.createElement("div", { className: "flex flex-1 overflow-hidden" }, /* @__PURE__ */ React13.createElement("div", { className: "flex flex-1 flex-col overflow-hidden" }, isThreadLoading && /* @__PURE__ */ React13.createElement("div", { className: "absolute left-0 top-0 z-10 flex h-full w-full justify-center pt-[100px]" }, /* @__PURE__ */ React13.createElement(LoaderCircle, { className: "flex h-[50px] w-[50px] animate-spin items-center justify-center text-primary" })), /* @__PURE__ */ React13.createElement("div", { className: "flex-1 overflow-y-auto px-6 pb-4 pt-4" }, /* @__PURE__ */ React13.createElement("div", { className: "flex h-full w-full items-stretch" }, /* @__PURE__ */ React13.createElement("div", { className: "flex h-full w-full flex-1" }))))));
    }
    const groupedTodos = {
      in_progress: todos.filter((t) => t.status === "in_progress"),
      pending: todos.filter((t) => t.status === "pending"),
      completed: todos.filter((t) => t.status === "completed")
    };
    const hasTasks = todos.length > 0;
    const hasFiles = Object.keys(files).length > 0;
    const handleInputChange = (e) => {
      setInput(e.target.value);
    };
    return /* @__PURE__ */ React13.createElement("div", { className: "flex flex-1 flex-col overflow-hidden" }, /* @__PURE__ */ React13.createElement(
      "div",
      {
        className: "flex-1 overflow-y-auto overflow-x-hidden overscroll-contain",
        ref: scrollRef
      },
      /* @__PURE__ */ React13.createElement(
        "div",
        {
          className: "mx-auto w-full max-w-[1024px] px-6 pb-6 pt-4",
          ref: contentRef
        },
        isThreadLoading ? skeleton : /* @__PURE__ */ React13.createElement(React13.Fragment, null, processedMessages.map((data, index) => {
          const messageUi = ui == null ? void 0 : ui.filter(
            (u) => {
              var _a;
              return ((_a = u.metadata) == null ? void 0 : _a.message_id) === data.message.id;
            }
          );
          return /* @__PURE__ */ React13.createElement(
            ChatMessage,
            {
              key: data.message.id,
              message: data.message,
              toolCalls: data.toolCalls,
              onRestartFromAIMessage: handleRestartFromAIMessage,
              onRestartFromSubTask: handleRestartFromSubTask,
              debugMode,
              isLoading,
              isLastMessage: index === processedMessages.length - 1,
              interrupt,
              ui: messageUi,
              stream
            }
          );
        }), interrupt && debugMode && /* @__PURE__ */ React13.createElement("div", { className: "mt-4" }, /* @__PURE__ */ React13.createElement(
          Button,
          {
            onClick: handleContinue,
            variant: "outline",
            className: "rounded-full px-3 py-1 text-xs"
          },
          "Continue"
        )))
      )
    ), /* @__PURE__ */ React13.createElement("div", { className: "flex-shrink-0 bg-background" }, /* @__PURE__ */ React13.createElement(
      "div",
      {
        className: cn(
          "mx-4 mb-6 flex flex-shrink-0 flex-col overflow-hidden rounded-xl border border-border bg-background",
          "mx-auto w-[calc(100%-32px)] max-w-[1024px] transition-colors duration-200 ease-in-out"
        )
      },
      (hasTasks || hasFiles) && /* @__PURE__ */ React13.createElement("div", { className: "flex max-h-72 flex-col overflow-y-auto border-b border-border bg-sidebar empty:hidden" }, !metaOpen && /* @__PURE__ */ React13.createElement(React13.Fragment, null, (() => {
        const activeTask = todos.find(
          (t) => t.status === "in_progress"
        );
        const totalTasks = todos.length;
        const remainingTasks = totalTasks - groupedTodos.pending.length;
        const isCompleted = totalTasks === remainingTasks;
        const tasksTrigger = (() => {
          if (!hasTasks) return null;
          return /* @__PURE__ */ React13.createElement(
            "button",
            {
              type: "button",
              onClick: () => setMetaOpen(
                (prev) => prev === "tasks" ? null : "tasks"
              ),
              className: "grid w-full cursor-pointer grid-cols-[auto_auto_1fr] items-center gap-3 px-[18px] py-3 text-left",
              "aria-expanded": metaOpen === "tasks"
            },
            (() => {
              if (isCompleted) {
                return [
                  /* @__PURE__ */ React13.createElement(
                    CheckCircle2,
                    {
                      key: "icon",
                      size: 16,
                      className: "text-success/80"
                    }
                  ),
                  /* @__PURE__ */ React13.createElement(
                    "span",
                    {
                      key: "label",
                      className: "ml-[1px] min-w-0 truncate text-sm"
                    },
                    "All tasks completed"
                  )
                ];
              }
              if (activeTask != null) {
                return [
                  /* @__PURE__ */ React13.createElement("div", { key: "icon" }, getStatusIcon(activeTask.status)),
                  /* @__PURE__ */ React13.createElement(
                    "span",
                    {
                      key: "label",
                      className: "ml-[1px] min-w-0 truncate text-sm"
                    },
                    "Task",
                    " ",
                    totalTasks - groupedTodos.pending.length,
                    " ",
                    "of ",
                    totalTasks
                  ),
                  /* @__PURE__ */ React13.createElement(
                    "span",
                    {
                      key: "content",
                      className: "min-w-0 gap-2 truncate text-sm text-muted-foreground"
                    },
                    activeTask.content
                  )
                ];
              }
              return [
                /* @__PURE__ */ React13.createElement(
                  Circle2,
                  {
                    key: "icon",
                    size: 16,
                    className: "text-tertiary/70"
                  }
                ),
                /* @__PURE__ */ React13.createElement(
                  "span",
                  {
                    key: "label",
                    className: "ml-[1px] min-w-0 truncate text-sm"
                  },
                  "Task",
                  " ",
                  totalTasks - groupedTodos.pending.length,
                  " of",
                  " ",
                  totalTasks
                )
              ];
            })()
          );
        })();
        const filesTrigger = (() => {
          if (!hasFiles) return null;
          return /* @__PURE__ */ React13.createElement(
            "button",
            {
              type: "button",
              onClick: () => setMetaOpen(
                (prev) => prev === "files" ? null : "files"
              ),
              className: "flex flex-shrink-0 cursor-pointer items-center gap-2 px-[18px] py-3 text-left text-sm",
              "aria-expanded": metaOpen === "files"
            },
            /* @__PURE__ */ React13.createElement(FileIcon, { size: 16 }),
            "Files (State)",
            /* @__PURE__ */ React13.createElement("span", { className: "h-4 min-w-4 rounded-full bg-[#2F6868] px-0.5 text-center text-[10px] leading-[16px] text-white" }, Object.keys(files).length)
          );
        })();
        return /* @__PURE__ */ React13.createElement("div", { className: "grid grid-cols-[1fr_auto_auto] items-center" }, tasksTrigger, filesTrigger);
      })()), metaOpen && /* @__PURE__ */ React13.createElement(React13.Fragment, null, /* @__PURE__ */ React13.createElement("div", { className: "sticky top-0 flex items-stretch bg-sidebar text-sm" }, hasTasks && /* @__PURE__ */ React13.createElement(
        "button",
        {
          type: "button",
          className: "py-3 pr-4 first:pl-[18px] aria-expanded:font-semibold",
          onClick: () => setMetaOpen(
            (prev) => prev === "tasks" ? null : "tasks"
          ),
          "aria-expanded": metaOpen === "tasks"
        },
        "Tasks"
      ), hasFiles && /* @__PURE__ */ React13.createElement(
        "button",
        {
          type: "button",
          className: "inline-flex items-center gap-2 py-3 pr-4 first:pl-[18px] aria-expanded:font-semibold",
          onClick: () => setMetaOpen(
            (prev) => prev === "files" ? null : "files"
          ),
          "aria-expanded": metaOpen === "files"
        },
        "Files (State)",
        /* @__PURE__ */ React13.createElement("span", { className: "h-4 min-w-4 rounded-full bg-[#2F6868] px-0.5 text-center text-[10px] leading-[16px] text-white" }, Object.keys(files).length)
      ), /* @__PURE__ */ React13.createElement(
        "button",
        {
          "aria-label": "Close",
          className: "flex-1",
          onClick: () => setMetaOpen(null)
        }
      )), /* @__PURE__ */ React13.createElement(
        "div",
        {
          ref: tasksContainerRef,
          className: "px-[18px]"
        },
        metaOpen === "tasks" && Object.entries(groupedTodos).filter(([_, todos2]) => todos2.length > 0).map(([status, todos2]) => /* @__PURE__ */ React13.createElement("div", { className: "mb-4" }, /* @__PURE__ */ React13.createElement("h3", { className: "mb-1 text-[10px] font-semibold uppercase tracking-wider text-tertiary" }, {
          pending: "Pending",
          in_progress: "In Progress",
          completed: "Completed"
        }[status]), /* @__PURE__ */ React13.createElement("div", { className: "grid grid-cols-[auto_1fr] gap-3 rounded-sm p-1 pl-0 text-sm" }, todos2.map((todo, index) => /* @__PURE__ */ React13.createElement(
          Fragment,
          {
            key: `${status}_${todo.id}_${index}`
          },
          getStatusIcon(todo.status, "mt-0.5"),
          /* @__PURE__ */ React13.createElement("span", { className: "break-words text-inherit" }, todo.content)
        ))))),
        metaOpen === "files" && /* @__PURE__ */ React13.createElement("div", { className: "mb-6" }, /* @__PURE__ */ React13.createElement(
          FilesPopover,
          {
            files,
            setFiles,
            editDisabled: isLoading === true || interrupt !== void 0
          }
        ))
      ))),
      /* @__PURE__ */ React13.createElement(
        "form",
        {
          onSubmit: handleSubmit,
          className: "flex flex-col"
        },
        /* @__PURE__ */ React13.createElement(
          "textarea",
          {
            ref: textareaRef,
            value: input,
            onChange: handleInputChange,
            onKeyDown: handleKeyDown,
            placeholder: isLoading ? "Running..." : "Write your message...",
            className: "font-inherit field-sizing-content flex-1 resize-none border-0 bg-transparent px-[18px] pb-[13px] pt-[14px] text-sm leading-7 text-primary outline-none placeholder:text-tertiary",
            rows: 1
          }
        ),
        /* @__PURE__ */ React13.createElement("div", { className: "flex justify-between gap-2 p-3" }, /* @__PURE__ */ React13.createElement("div", { className: "flex items-center gap-2" }, controls), /* @__PURE__ */ React13.createElement("div", { className: "flex justify-end gap-2" }, /* @__PURE__ */ React13.createElement(
          Button,
          {
            type: isLoading ? "button" : "submit",
            variant: isLoading ? "destructive" : "default",
            onClick: isLoading ? stopStream : handleSubmit,
            disabled: !isLoading && (submitDisabled || !input.trim())
          },
          isLoading ? /* @__PURE__ */ React13.createElement(React13.Fragment, null, /* @__PURE__ */ React13.createElement(Square, { size: 14 }), /* @__PURE__ */ React13.createElement("span", null, "Stop")) : /* @__PURE__ */ React13.createElement(React13.Fragment, null, /* @__PURE__ */ React13.createElement(ArrowUp, { size: 18 }), /* @__PURE__ */ React13.createElement("span", null, "Send"))
        )))
      )
    ), banner && /* @__PURE__ */ React13.createElement("div", { className: "mx-auto mb-3 mt-3 w-[calc(100%-32px)] max-w-[512px]" }, banner)));
  }
);
ChatInterface.displayName = "ChatInterface";

// src/components/ChatMessage.tsx
import React14, { useMemo as useMemo7, useState as useState6, useCallback as useCallback7 } from "react";
import { RotateCcw as RotateCcw2 } from "lucide-react";
var ChatMessage2 = React14.memo(
  ({
    message,
    toolCalls,
    onRestartFromAIMessage,
    onRestartFromSubTask,
    debugMode,
    isLastMessage,
    isLoading,
    interrupt,
    ui,
    stream
  }) => {
    const isUser = message.type === "human";
    const isAIMessage = message.type === "ai";
    const messageContent = extractStringFromMessageContent(message);
    const hasContent = messageContent && messageContent.trim() !== "";
    const hasToolCalls = toolCalls.length > 0;
    const subAgents = useMemo7(() => {
      return toolCalls.filter((toolCall) => {
        return toolCall.name === "task" && toolCall.args["subagent_type"] && toolCall.args["subagent_type"] !== "" && toolCall.args["subagent_type"] !== null;
      }).map((toolCall) => {
        return {
          id: toolCall.id,
          name: toolCall.name,
          subAgentName: String(toolCall.args["subagent_type"] || ""),
          input: toolCall.args,
          output: toolCall.result ? { result: toolCall.result } : void 0,
          status: toolCall.status
        };
      });
    }, [toolCalls]);
    const [expandedSubAgents, setExpandedSubAgents] = useState6({});
    const isSubAgentExpanded = useCallback7(
      (id) => {
        var _a;
        return (_a = expandedSubAgents[id]) != null ? _a : true;
      },
      [expandedSubAgents]
    );
    const toggleSubAgent = useCallback7((id) => {
      setExpandedSubAgents((prev) => __spreadProps(__spreadValues({}, prev), {
        [id]: prev[id] === void 0 ? false : !prev[id]
      }));
    }, []);
    const interruptTitle = interrupt ? getInterruptTitle(interrupt) : "";
    return /* @__PURE__ */ React14.createElement(
      "div",
      {
        className: cn(
          "flex w-full max-w-full overflow-x-hidden",
          isUser && "flex-row-reverse"
        )
      },
      /* @__PURE__ */ React14.createElement(
        "div",
        {
          className: cn(
            "min-w-0 max-w-full",
            isUser ? "max-w-[70%]" : "w-full"
          )
        },
        (hasContent || debugMode) && /* @__PURE__ */ React14.createElement("div", { className: cn("relative flex items-end gap-0") }, /* @__PURE__ */ React14.createElement(
          "div",
          {
            className: cn(
              "mt-4 overflow-hidden break-words text-sm font-normal leading-[150%]",
              isUser ? "rounded-xl rounded-br-none border border-border px-3 py-2 text-foreground" : "text-primary"
            ),
            style: isUser ? { backgroundColor: "var(--color-user-message-bg)" } : void 0
          },
          isUser ? /* @__PURE__ */ React14.createElement("p", { className: "m-0 whitespace-pre-wrap break-words text-sm leading-relaxed" }, messageContent) : hasContent ? /* @__PURE__ */ React14.createElement(MarkdownContent, { content: messageContent }) : debugMode ? /* @__PURE__ */ React14.createElement("p", { className: "m-0 whitespace-nowrap text-xs italic" }, "Empty Message") : null
        ), debugMode && isAIMessage && !(isLastMessage && isLoading) && /* @__PURE__ */ React14.createElement(
          "button",
          {
            onClick: () => onRestartFromAIMessage(message),
            className: "absolute bottom-1 right-1 -scale-x-100 rounded-full bg-black/10 p-1 transition-colors duration-200 hover:bg-black/20"
          },
          /* @__PURE__ */ React14.createElement(RotateCcw2, { className: "h-3 w-3 text-gray-600" })
        )),
        hasToolCalls && /* @__PURE__ */ React14.createElement("div", { className: "mt-4 flex w-full flex-col" }, toolCalls.map((toolCall, idx, arr) => {
          if (toolCall.name === "task") return null;
          const uiComponent = ui == null ? void 0 : ui.find(
            (u) => {
              var _a;
              return ((_a = u.metadata) == null ? void 0 : _a.tool_call_id) === toolCall.id;
            }
          );
          const isInterrupted = idx === arr.length - 1 && toolCall.name === interruptTitle && isLastMessage;
          return /* @__PURE__ */ React14.createElement(
            ToolCallBox,
            {
              key: toolCall.id,
              toolCall,
              uiComponent,
              stream,
              isInterrupted
            }
          );
        })),
        !isUser && subAgents.length > 0 && /* @__PURE__ */ React14.createElement("div", { className: "flex w-fit max-w-full flex-col gap-4" }, subAgents.map((subAgent) => /* @__PURE__ */ React14.createElement(
          "div",
          {
            key: subAgent.id,
            className: "flex w-full flex-col gap-2"
          },
          /* @__PURE__ */ React14.createElement("div", { className: "flex items-end gap-2" }, /* @__PURE__ */ React14.createElement("div", { className: "w-[calc(100%-100px)]" }, /* @__PURE__ */ React14.createElement(
            SubAgentIndicator,
            {
              subAgent,
              onClick: () => toggleSubAgent(subAgent.id),
              isExpanded: isSubAgentExpanded(subAgent.id)
            }
          )), /* @__PURE__ */ React14.createElement("div", { className: "relative h-full min-h-[40px] w-[72px] flex-shrink-0" }, debugMode && subAgent.status === "completed" && /* @__PURE__ */ React14.createElement(
            "button",
            {
              onClick: () => onRestartFromSubTask(subAgent.id),
              className: "absolute bottom-1 right-1 -scale-x-100 rounded-full bg-black/10 p-1 transition-colors duration-200 hover:bg-black/20"
            },
            /* @__PURE__ */ React14.createElement(RotateCcw2, { className: "h-3 w-3 text-gray-600" })
          ))),
          isSubAgentExpanded(subAgent.id) && /* @__PURE__ */ React14.createElement("div", { className: "w-full max-w-full" }, /* @__PURE__ */ React14.createElement("div", { className: "bg-surface border-border-light rounded-md border p-4" }, /* @__PURE__ */ React14.createElement("h4", { className: "text-primary/70 mb-2 text-xs font-semibold uppercase tracking-wider" }, "Input"), /* @__PURE__ */ React14.createElement("div", { className: "mb-4" }, /* @__PURE__ */ React14.createElement(
            MarkdownContent,
            {
              content: extractSubAgentContent(subAgent.input)
            }
          )), subAgent.output && /* @__PURE__ */ React14.createElement(React14.Fragment, null, /* @__PURE__ */ React14.createElement("h4", { className: "text-primary/70 mb-2 text-xs font-semibold uppercase tracking-wider" }, "Output"), /* @__PURE__ */ React14.createElement(
            MarkdownContent,
            {
              content: extractSubAgentContent(subAgent.output)
            }
          ))))
        )))
      )
    );
  }
);
ChatMessage2.displayName = "ChatMessage";

// src/components/ThreadList.tsx
import { useEffect as useEffect5, useMemo as useMemo8, useState as useState7, useRef as useRef3, useCallback as useCallback8 } from "react";
import { format } from "date-fns";
import { Loader2 as Loader23, MessageSquare, X as X2 } from "lucide-react";
import { useQueryState as useQueryState3 } from "nuqs";

// src/components/ui/skeleton.tsx
function Skeleton(_a) {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ React.createElement(
    "div",
    __spreadValues({
      className: cn("animate-pulse rounded-md bg-muted", className)
    }, props)
  );
}

// src/components/ui/select.tsx
import * as React15 from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown as ChevronDown4, ChevronUp as ChevronUp3 } from "lucide-react";
var Select = SelectPrimitive.Root;
var SelectGroup = SelectPrimitive.Group;
var SelectValue = SelectPrimitive.Value;
var SelectTrigger = React15.forwardRef((_a, ref) => {
  var _b = _a, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ React15.createElement(
    SelectPrimitive.Trigger,
    __spreadValues({
      ref,
      className: cn(
        "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[placeholder]:text-muted-foreground [&>span]:line-clamp-1",
        className
      )
    }, props),
    children,
    /* @__PURE__ */ React15.createElement(SelectPrimitive.Icon, { asChild: true }, /* @__PURE__ */ React15.createElement(ChevronDown4, { className: "h-4 w-4 opacity-50" }))
  );
});
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;
var SelectScrollUpButton = React15.forwardRef((_a, ref) => {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React15.createElement(
    SelectPrimitive.ScrollUpButton,
    __spreadValues({
      ref,
      className: cn(
        "flex cursor-default items-center justify-center py-1",
        className
      )
    }, props),
    /* @__PURE__ */ React15.createElement(ChevronUp3, { className: "h-4 w-4" })
  );
});
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;
var SelectScrollDownButton = React15.forwardRef((_a, ref) => {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React15.createElement(
    SelectPrimitive.ScrollDownButton,
    __spreadValues({
      ref,
      className: cn(
        "flex cursor-default items-center justify-center py-1",
        className
      )
    }, props),
    /* @__PURE__ */ React15.createElement(ChevronDown4, { className: "h-4 w-4" })
  );
});
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;
var SelectContent = React15.forwardRef((_a, ref) => {
  var _b = _a, { className, children, position = "popper" } = _b, props = __objRest(_b, ["className", "children", "position"]);
  return /* @__PURE__ */ React15.createElement(SelectPrimitive.Portal, null, /* @__PURE__ */ React15.createElement(
    SelectPrimitive.Content,
    __spreadValues({
      ref,
      className: cn(
        "relative z-50 max-h-[--radix-select-content-available-height] min-w-[8rem] origin-[--radix-select-content-transform-origin] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className
      ),
      position
    }, props),
    /* @__PURE__ */ React15.createElement(SelectScrollUpButton, null),
    /* @__PURE__ */ React15.createElement(
      SelectPrimitive.Viewport,
      {
        className: cn(
          "p-1",
          position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
        )
      },
      children
    ),
    /* @__PURE__ */ React15.createElement(SelectScrollDownButton, null)
  ));
});
SelectContent.displayName = SelectPrimitive.Content.displayName;
var SelectLabel = React15.forwardRef((_a, ref) => {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React15.createElement(
    SelectPrimitive.Label,
    __spreadValues({
      ref,
      className: cn("py-1.5 pl-8 pr-2 text-sm font-semibold", className)
    }, props)
  );
});
SelectLabel.displayName = SelectPrimitive.Label.displayName;
var SelectItem = React15.forwardRef((_a, ref) => {
  var _b = _a, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ React15.createElement(
    SelectPrimitive.Item,
    __spreadValues({
      ref,
      className: cn(
        "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      )
    }, props),
    /* @__PURE__ */ React15.createElement("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center" }, /* @__PURE__ */ React15.createElement(SelectPrimitive.ItemIndicator, null, /* @__PURE__ */ React15.createElement(Check, { className: "h-4 w-4" }))),
    /* @__PURE__ */ React15.createElement(SelectPrimitive.ItemText, null, children)
  );
});
SelectItem.displayName = SelectPrimitive.Item.displayName;
var SelectSeparator = React15.forwardRef((_a, ref) => {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React15.createElement(
    SelectPrimitive.Separator,
    __spreadValues({
      ref,
      className: cn("-mx-1 my-1 h-px bg-muted", className)
    }, props)
  );
});
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;

// src/app/hooks/useThreads.ts
import useSWRInfinite from "swr/infinite";
import { Client as Client2 } from "@langchain/langgraph-sdk";

// src/lib/config.ts
var CONFIG_KEY = "deep-agent-config";
function getConfig() {
  if (typeof window === "undefined") return null;
  const stored = localStorage.getItem(CONFIG_KEY);
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch (e) {
    return null;
  }
}
function saveConfig(config) {
  if (typeof window === "undefined") return;
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
}

// src/app/hooks/useThreads.ts
var DEFAULT_PAGE_SIZE = 20;
function useThreads(props) {
  const pageSize = props.limit || DEFAULT_PAGE_SIZE;
  return useSWRInfinite(
    (pageIndex, previousPageData) => {
      const config = getConfig();
      const apiKey = (config == null ? void 0 : config.langsmithApiKey) || process.env.NEXT_PUBLIC_LANGSMITH_API_KEY || "";
      if (!config || !apiKey) {
        return null;
      }
      if (previousPageData && previousPageData.length === 0) {
        return null;
      }
      return {
        kind: "threads",
        pageIndex,
        pageSize,
        deploymentUrl: config.deploymentUrl,
        assistantId: config.assistantId,
        apiKey,
        status: props == null ? void 0 : props.status
      };
    },
    async ({
      deploymentUrl,
      assistantId,
      apiKey,
      status,
      pageIndex,
      pageSize: pageSize2
    }) => {
      const client = new Client2({
        apiUrl: deploymentUrl,
        defaultHeaders: {
          "X-Api-Key": apiKey
        }
      });
      const threads = await client.threads.search({
        limit: pageSize2,
        offset: pageIndex * pageSize2,
        sortBy: "updated_at",
        sortOrder: "desc",
        status,
        metadata: { assistant_id: assistantId }
      });
      return threads.map((thread) => {
        var _a, _b;
        let title = "Untitled Thread";
        let description = "";
        try {
          if (thread.values && typeof thread.values === "object") {
            const values = thread.values;
            const firstHumanMessage = values.messages.find(
              (m) => m.type === "human"
            );
            if (firstHumanMessage == null ? void 0 : firstHumanMessage.content) {
              const content = typeof firstHumanMessage.content === "string" ? firstHumanMessage.content : ((_a = firstHumanMessage.content[0]) == null ? void 0 : _a.text) || "";
              title = content.slice(0, 50) + (content.length > 50 ? "..." : "");
            }
            const firstAiMessage = values.messages.find(
              (m) => m.type === "ai"
            );
            if (firstAiMessage == null ? void 0 : firstAiMessage.content) {
              const content = typeof firstAiMessage.content === "string" ? firstAiMessage.content : ((_b = firstAiMessage.content[0]) == null ? void 0 : _b.text) || "";
              description = content.slice(0, 100);
            }
          }
        } catch (e) {
          title = `Thread ${thread.thread_id.slice(0, 8)}`;
        }
        return {
          id: thread.thread_id,
          updatedAt: new Date(thread.updated_at),
          status: thread.status,
          title,
          description,
          assistantId
        };
      });
    },
    {
      revalidateFirstPage: true,
      revalidateOnFocus: true
    }
  );
}

// src/components/ThreadList.tsx
var GROUP_LABELS = {
  interrupted: "Requiring Attention",
  today: "Today",
  yesterday: "Yesterday",
  week: "This Week",
  older: "Older"
};
var STATUS_COLORS = {
  idle: "bg-green-500",
  busy: "bg-blue-500",
  interrupted: "bg-orange-500",
  error: "bg-red-600"
};
function getThreadColor(status) {
  var _a;
  return (_a = STATUS_COLORS[status]) != null ? _a : "bg-gray-400";
}
function formatTime(date, now = /* @__PURE__ */ new Date()) {
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1e3 * 60 * 60 * 24));
  if (days === 0) return format(date, "HH:mm");
  if (days === 1) return "Yesterday";
  if (days < 7) return format(date, "EEEE");
  return format(date, "MM/dd");
}
function StatusFilterItem({
  status,
  label,
  badge
}) {
  return /* @__PURE__ */ React.createElement("span", { className: "inline-flex items-center gap-2" }, /* @__PURE__ */ React.createElement(
    "span",
    {
      className: cn(
        "inline-block size-2 rounded-full",
        getThreadColor(status)
      )
    }
  ), label, badge !== void 0 && badge > 0 && /* @__PURE__ */ React.createElement("span", { className: "ml-1 inline-flex items-center justify-center rounded-full bg-red-600 px-1.5 py-0.5 text-xs font-bold leading-none text-white" }, badge));
}
function ErrorState({ message }) {
  return /* @__PURE__ */ React.createElement("div", { className: "flex flex-col items-center justify-center p-8 text-center" }, /* @__PURE__ */ React.createElement("p", { className: "text-sm text-red-600" }, "Failed to load threads"), /* @__PURE__ */ React.createElement("p", { className: "mt-1 text-xs text-muted-foreground" }, message));
}
function LoadingState() {
  return /* @__PURE__ */ React.createElement("div", { className: "space-y-2 p-4" }, Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ React.createElement(
    Skeleton,
    {
      key: i,
      className: "h-16 w-full"
    }
  )));
}
function EmptyState() {
  return /* @__PURE__ */ React.createElement("div", { className: "flex flex-col items-center justify-center p-8 text-center" }, /* @__PURE__ */ React.createElement(MessageSquare, { className: "mb-2 h-12 w-12 text-gray-300" }), /* @__PURE__ */ React.createElement("p", { className: "text-sm text-muted-foreground" }, "No threads found"));
}
function ThreadList({
  onThreadSelect,
  onMutateReady,
  onClose,
  onInterruptCountChange
}) {
  var _a, _b, _c, _d, _e, _f;
  const [currentThreadId] = useQueryState3("threadId");
  const [statusFilter, setStatusFilter] = useState7("all");
  const threads = useThreads({
    status: statusFilter === "all" ? void 0 : statusFilter,
    limit: 20
  });
  const flattened = useMemo8(() => {
    var _a2, _b2;
    return (_b2 = (_a2 = threads.data) == null ? void 0 : _a2.flat()) != null ? _b2 : [];
  }, [threads.data]);
  const isLoadingMore = threads.size > 0 && ((_a = threads.data) == null ? void 0 : _a[threads.size - 1]) == null;
  const isEmpty = ((_c = (_b = threads.data) == null ? void 0 : _b.at(0)) == null ? void 0 : _c.length) === 0;
  const isReachingEnd = isEmpty || ((_f = (_e = (_d = threads.data) == null ? void 0 : _d.at(-1)) == null ? void 0 : _e.length) != null ? _f : 0) < 20;
  const grouped = useMemo8(() => {
    const now = /* @__PURE__ */ new Date();
    const groups = {
      interrupted: [],
      today: [],
      yesterday: [],
      week: [],
      older: []
    };
    flattened.forEach((thread) => {
      if (thread.status === "interrupted") {
        groups.interrupted.push(thread);
        return;
      }
      const diff = now.getTime() - thread.updatedAt.getTime();
      const days = Math.floor(diff / (1e3 * 60 * 60 * 24));
      if (days === 0) {
        groups.today.push(thread);
      } else if (days === 1) {
        groups.yesterday.push(thread);
      } else if (days < 7) {
        groups.week.push(thread);
      } else {
        groups.older.push(thread);
      }
    });
    return groups;
  }, [flattened]);
  const interruptedCount = useMemo8(() => {
    return flattened.filter((t) => t.status === "interrupted").length;
  }, [flattened]);
  const onMutateReadyRef = useRef3(onMutateReady);
  const mutateRef = useRef3(threads.mutate);
  useEffect5(() => {
    onMutateReadyRef.current = onMutateReady;
  }, [onMutateReady]);
  useEffect5(() => {
    mutateRef.current = threads.mutate;
  }, [threads.mutate]);
  const mutateFn = useCallback8(() => {
    mutateRef.current();
  }, []);
  useEffect5(() => {
    var _a2;
    (_a2 = onMutateReadyRef.current) == null ? void 0 : _a2.call(onMutateReadyRef, mutateFn);
  }, []);
  useEffect5(() => {
    onInterruptCountChange == null ? void 0 : onInterruptCountChange(interruptedCount);
  }, [interruptedCount, onInterruptCountChange]);
  return /* @__PURE__ */ React.createElement("div", { className: "absolute inset-0 flex flex-col" }, /* @__PURE__ */ React.createElement("div", { className: "grid flex-shrink-0 grid-cols-[1fr_auto] items-center gap-3 border-b border-border p-4" }, /* @__PURE__ */ React.createElement("h2", { className: "text-lg font-semibold tracking-tight" }, "Threads"), /* @__PURE__ */ React.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React.createElement(
    Select,
    {
      value: statusFilter,
      onValueChange: (v) => setStatusFilter(v)
    },
    /* @__PURE__ */ React.createElement(SelectTrigger, { className: "w-fit" }, /* @__PURE__ */ React.createElement(SelectValue, null)),
    /* @__PURE__ */ React.createElement(SelectContent, { align: "end" }, /* @__PURE__ */ React.createElement(SelectItem, { value: "all" }, "All statuses"), /* @__PURE__ */ React.createElement(SelectSeparator, null), /* @__PURE__ */ React.createElement(SelectGroup, null, /* @__PURE__ */ React.createElement(SelectLabel, null, "Active"), /* @__PURE__ */ React.createElement(SelectItem, { value: "idle" }, /* @__PURE__ */ React.createElement(
      StatusFilterItem,
      {
        status: "idle",
        label: "Idle"
      }
    )), /* @__PURE__ */ React.createElement(SelectItem, { value: "busy" }, /* @__PURE__ */ React.createElement(
      StatusFilterItem,
      {
        status: "busy",
        label: "Busy"
      }
    ))), /* @__PURE__ */ React.createElement(SelectSeparator, null), /* @__PURE__ */ React.createElement(SelectGroup, null, /* @__PURE__ */ React.createElement(SelectLabel, null, "Attention"), /* @__PURE__ */ React.createElement(SelectItem, { value: "interrupted" }, /* @__PURE__ */ React.createElement(
      StatusFilterItem,
      {
        status: "interrupted",
        label: "Interrupted",
        badge: interruptedCount
      }
    )), /* @__PURE__ */ React.createElement(SelectItem, { value: "error" }, /* @__PURE__ */ React.createElement(
      StatusFilterItem,
      {
        status: "error",
        label: "Error"
      }
    ))))
  ), onClose && /* @__PURE__ */ React.createElement(
    Button,
    {
      variant: "ghost",
      size: "icon",
      onClick: onClose,
      className: "h-8 w-8",
      "aria-label": "Close threads sidebar"
    },
    /* @__PURE__ */ React.createElement(X2, { className: "h-4 w-4" })
  ))), /* @__PURE__ */ React.createElement(ScrollArea, { className: "h-0 flex-1" }, threads.error && /* @__PURE__ */ React.createElement(ErrorState, { message: threads.error.message }), !threads.error && !threads.data && threads.isLoading && /* @__PURE__ */ React.createElement(LoadingState, null), !threads.error && !threads.isLoading && isEmpty && /* @__PURE__ */ React.createElement(EmptyState, null), !threads.error && !isEmpty && /* @__PURE__ */ React.createElement("div", { className: "box-border w-full max-w-full overflow-hidden p-2" }, Object.keys(GROUP_LABELS).map((group) => {
    const groupThreads = grouped[group];
    if (groupThreads.length === 0) return null;
    return /* @__PURE__ */ React.createElement(
      "div",
      {
        key: group,
        className: "mb-4"
      },
      /* @__PURE__ */ React.createElement("h4", { className: "m-0 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground" }, GROUP_LABELS[group]),
      /* @__PURE__ */ React.createElement("div", { className: "flex flex-col gap-1" }, groupThreads.map((thread) => /* @__PURE__ */ React.createElement(
        "button",
        {
          key: thread.id,
          type: "button",
          onClick: () => onThreadSelect(thread.id),
          className: cn(
            "grid w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-3 text-left transition-colors duration-200",
            "hover:bg-accent",
            currentThreadId === thread.id ? "border border-primary bg-accent hover:bg-accent" : "border border-transparent bg-transparent"
          ),
          "aria-current": currentThreadId === thread.id
        },
        /* @__PURE__ */ React.createElement("div", { className: "min-w-0 flex-1" }, /* @__PURE__ */ React.createElement("div", { className: "mb-1 flex items-center justify-between" }, /* @__PURE__ */ React.createElement("h3", { className: "truncate text-sm font-semibold" }, thread.title), /* @__PURE__ */ React.createElement("span", { className: "ml-2 flex-shrink-0 text-xs text-muted-foreground" }, formatTime(thread.updatedAt))), /* @__PURE__ */ React.createElement("div", { className: "flex items-center justify-between" }, /* @__PURE__ */ React.createElement("p", { className: "flex-1 truncate text-sm text-muted-foreground" }, thread.description), /* @__PURE__ */ React.createElement("div", { className: "ml-2 flex-shrink-0" }, /* @__PURE__ */ React.createElement(
          "div",
          {
            className: cn(
              "h-2 w-2 rounded-full",
              getThreadColor(thread.status)
            )
          }
        ))))
      )))
    );
  }), !isReachingEnd && /* @__PURE__ */ React.createElement("div", { className: "flex justify-center py-4" }, /* @__PURE__ */ React.createElement(
    Button,
    {
      variant: "outline",
      size: "sm",
      onClick: () => threads.setSize(threads.size + 1),
      disabled: isLoadingMore
    },
    isLoadingMore ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(Loader23, { className: "mr-2 h-4 w-4 animate-spin" }), "Loading...") : "Load More"
  )))));
}

// src/components/ConfigDialog.tsx
import { useState as useState8, useEffect as useEffect6 } from "react";

// src/components/ui/label.tsx
import * as React16 from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cva as cva2 } from "class-variance-authority";
var labelVariants = cva2(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
);
var Label2 = React16.forwardRef((_a, ref) => {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ React16.createElement(
    LabelPrimitive.Root,
    __spreadValues({
      ref,
      className: cn(labelVariants(), className)
    }, props)
  );
});
Label2.displayName = LabelPrimitive.Root.displayName;

// src/components/ConfigDialog.tsx
function ConfigDialog({
  open,
  onOpenChange,
  onSave,
  initialConfig
}) {
  const [deploymentUrl, setDeploymentUrl] = useState8(
    (initialConfig == null ? void 0 : initialConfig.deploymentUrl) || ""
  );
  const [assistantId, setAssistantId] = useState8(
    (initialConfig == null ? void 0 : initialConfig.assistantId) || ""
  );
  const [langsmithApiKey, setLangsmithApiKey] = useState8(
    (initialConfig == null ? void 0 : initialConfig.langsmithApiKey) || ""
  );
  useEffect6(() => {
    if (open && initialConfig) {
      setDeploymentUrl(initialConfig.deploymentUrl);
      setAssistantId(initialConfig.assistantId);
      setLangsmithApiKey(initialConfig.langsmithApiKey || "");
    }
  }, [open, initialConfig]);
  const handleSave = () => {
    if (!deploymentUrl || !assistantId) {
      alert("Please fill in all required fields");
      return;
    }
    onSave({
      deploymentUrl,
      assistantId,
      langsmithApiKey: langsmithApiKey || void 0
    });
    onOpenChange(false);
  };
  return /* @__PURE__ */ React.createElement(
    Dialog,
    {
      open,
      onOpenChange
    },
    /* @__PURE__ */ React.createElement(DialogContent, { className: "sm:max-w-[525px]" }, /* @__PURE__ */ React.createElement(DialogHeader, null, /* @__PURE__ */ React.createElement(DialogTitle, null, "Configuration"), /* @__PURE__ */ React.createElement(DialogDescription, null, "Configure your LangGraph deployment settings. These settings are saved in your browser's local storage.")), /* @__PURE__ */ React.createElement("div", { className: "grid gap-4 py-4" }, /* @__PURE__ */ React.createElement("div", { className: "grid gap-2" }, /* @__PURE__ */ React.createElement(Label2, { htmlFor: "deploymentUrl" }, "Deployment URL"), /* @__PURE__ */ React.createElement(
      Input,
      {
        id: "deploymentUrl",
        placeholder: "https://<deployment-url>",
        value: deploymentUrl,
        onChange: (e) => setDeploymentUrl(e.target.value)
      }
    )), /* @__PURE__ */ React.createElement("div", { className: "grid gap-2" }, /* @__PURE__ */ React.createElement(Label2, { htmlFor: "assistantId" }, "Assistant ID"), /* @__PURE__ */ React.createElement(
      Input,
      {
        id: "assistantId",
        placeholder: "<assistant-id>",
        value: assistantId,
        onChange: (e) => setAssistantId(e.target.value)
      }
    )), /* @__PURE__ */ React.createElement("div", { className: "grid gap-2" }, /* @__PURE__ */ React.createElement(Label2, { htmlFor: "langsmithApiKey" }, "LangSmith API Key", " ", /* @__PURE__ */ React.createElement("span", { className: "text-muted-foreground" }, "(Optional)")), /* @__PURE__ */ React.createElement(
      Input,
      {
        id: "langsmithApiKey",
        type: "password",
        placeholder: "lsv2_pt_...",
        value: langsmithApiKey,
        onChange: (e) => setLangsmithApiKey(e.target.value)
      }
    ))), /* @__PURE__ */ React.createElement(DialogFooter, null, /* @__PURE__ */ React.createElement(
      Button,
      {
        variant: "outline",
        onClick: () => onOpenChange(false)
      },
      "Cancel"
    ), /* @__PURE__ */ React.createElement(Button, { onClick: handleSave }, "Save")))
  );
}

// src/components/FileViewDialog.tsx
import React17, { useMemo as useMemo9, useCallback as useCallback9, useState as useState9, useEffect as useEffect7 } from "react";
import { FileText as FileText3, Copy as Copy2, Download as Download2, Edit as Edit2, Save as Save2, X as X3, Loader2 as Loader24 } from "lucide-react";
import { Prism as SyntaxHighlighter3 } from "react-syntax-highlighter";
import { oneDark as oneDark3 } from "react-syntax-highlighter/dist/esm/styles/prism";
import { toast as toast2 } from "sonner";
import useSWRMutation2 from "swr/mutation";
var LANGUAGE_MAP2 = {
  js: "javascript",
  jsx: "javascript",
  ts: "typescript",
  tsx: "typescript",
  py: "python",
  rb: "ruby",
  go: "go",
  rs: "rust",
  java: "java",
  cpp: "cpp",
  c: "c",
  cs: "csharp",
  php: "php",
  swift: "swift",
  kt: "kotlin",
  scala: "scala",
  sh: "bash",
  bash: "bash",
  zsh: "bash",
  json: "json",
  xml: "xml",
  html: "html",
  css: "css",
  scss: "scss",
  sass: "sass",
  less: "less",
  sql: "sql",
  yaml: "yaml",
  yml: "yaml",
  toml: "toml",
  ini: "ini",
  dockerfile: "dockerfile",
  makefile: "makefile"
};
var FileViewDialog2 = React17.memo(({ file, onSaveFile, onClose, editDisabled }) => {
  const [isEditingMode, setIsEditingMode] = useState9(file === null);
  const [fileName, setFileName] = useState9(String((file == null ? void 0 : file.path) || ""));
  const [fileContent, setFileContent] = useState9(String((file == null ? void 0 : file.content) || ""));
  const fileUpdate = useSWRMutation2(
    { kind: "files-update", fileName, fileContent },
    async ({ fileName: fileName2, fileContent: fileContent2 }) => {
      if (!fileName2 || !fileContent2) return;
      return await onSaveFile(fileName2, fileContent2);
    },
    {
      onSuccess: () => setIsEditingMode(false),
      onError: (error) => toast2.error(`Failed to save file: ${error}`)
    }
  );
  useEffect7(() => {
    setFileName(String((file == null ? void 0 : file.path) || ""));
    setFileContent(String((file == null ? void 0 : file.content) || ""));
    setIsEditingMode(file === null);
  }, [file]);
  const fileExtension = useMemo9(() => {
    var _a;
    const fileNameStr = String(fileName || "");
    return ((_a = fileNameStr.split(".").pop()) == null ? void 0 : _a.toLowerCase()) || "";
  }, [fileName]);
  const isMarkdown = useMemo9(() => {
    return fileExtension === "md" || fileExtension === "markdown";
  }, [fileExtension]);
  const language = useMemo9(() => {
    return LANGUAGE_MAP2[fileExtension] || "text";
  }, [fileExtension]);
  const handleCopy = useCallback9(() => {
    if (fileContent) {
      navigator.clipboard.writeText(fileContent);
    }
  }, [fileContent]);
  const handleDownload = useCallback9(() => {
    if (fileContent && fileName) {
      const blob = new Blob([fileContent], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  }, [fileContent, fileName]);
  const handleEdit = useCallback9(() => {
    setIsEditingMode(true);
  }, []);
  const handleCancel = useCallback9(() => {
    if (file === null) {
      onClose();
    } else {
      setFileName(String(file.path));
      setFileContent(String(file.content));
      setIsEditingMode(false);
    }
  }, [file, onClose]);
  const fileNameIsValid = useMemo9(() => {
    return fileName.trim() !== "" && !fileName.includes("/") && !fileName.includes(" ");
  }, [fileName]);
  return /* @__PURE__ */ React17.createElement(
    Dialog,
    {
      open: true,
      onOpenChange: onClose
    },
    /* @__PURE__ */ React17.createElement(DialogContent, { className: "flex h-[80vh] max-h-[80vh] min-w-[60vw] flex-col p-6" }, /* @__PURE__ */ React17.createElement(DialogTitle, { className: "sr-only" }, (file == null ? void 0 : file.path) || "New File"), /* @__PURE__ */ React17.createElement("div", { className: "mb-4 flex items-center justify-between border-b border-border pb-4" }, /* @__PURE__ */ React17.createElement("div", { className: "flex min-w-0 items-center gap-2" }, /* @__PURE__ */ React17.createElement(FileText3, { className: "text-primary/50 h-5 w-5 shrink-0" }), isEditingMode && file === null ? /* @__PURE__ */ React17.createElement(
      Input,
      {
        value: fileName,
        onChange: (e) => setFileName(e.target.value),
        placeholder: "Enter filename...",
        className: "text-base font-medium",
        "aria-invalid": !fileNameIsValid
      }
    ) : /* @__PURE__ */ React17.createElement("span", { className: "overflow-hidden text-ellipsis whitespace-nowrap text-base font-medium text-primary" }, file == null ? void 0 : file.path)), /* @__PURE__ */ React17.createElement("div", { className: "flex shrink-0 items-center gap-1" }, !isEditingMode && /* @__PURE__ */ React17.createElement(React17.Fragment, null, /* @__PURE__ */ React17.createElement(
      Button,
      {
        onClick: handleEdit,
        variant: "ghost",
        size: "sm",
        className: "h-8 px-2",
        disabled: editDisabled
      },
      /* @__PURE__ */ React17.createElement(
        Edit2,
        {
          size: 16,
          className: "mr-1"
        }
      ),
      "Edit"
    ), /* @__PURE__ */ React17.createElement(
      Button,
      {
        onClick: handleCopy,
        variant: "ghost",
        size: "sm",
        className: "h-8 px-2"
      },
      /* @__PURE__ */ React17.createElement(
        Copy2,
        {
          size: 16,
          className: "mr-1"
        }
      ),
      "Copy"
    ), /* @__PURE__ */ React17.createElement(
      Button,
      {
        onClick: handleDownload,
        variant: "ghost",
        size: "sm",
        className: "h-8 px-2"
      },
      /* @__PURE__ */ React17.createElement(
        Download2,
        {
          size: 16,
          className: "mr-1"
        }
      ),
      "Download"
    )))), /* @__PURE__ */ React17.createElement("div", { className: "min-h-0 flex-1 overflow-hidden" }, isEditingMode ? /* @__PURE__ */ React17.createElement(
      Textarea,
      {
        value: fileContent,
        onChange: (e) => setFileContent(e.target.value),
        placeholder: "Enter file content...",
        className: "h-full min-h-[400px] resize-none font-mono text-sm"
      }
    ) : /* @__PURE__ */ React17.createElement(ScrollArea, { className: "bg-surface h-full rounded-md" }, /* @__PURE__ */ React17.createElement("div", { className: "p-4" }, fileContent ? isMarkdown ? /* @__PURE__ */ React17.createElement("div", { className: "rounded-md p-6" }, /* @__PURE__ */ React17.createElement(MarkdownContent, { content: fileContent })) : /* @__PURE__ */ React17.createElement(
      SyntaxHighlighter3,
      {
        language,
        style: oneDark3,
        customStyle: {
          margin: 0,
          borderRadius: "0.5rem",
          fontSize: "0.875rem"
        },
        showLineNumbers: true,
        wrapLines: true,
        lineProps: {
          style: {
            whiteSpace: "pre-wrap"
          }
        }
      },
      fileContent
    ) : /* @__PURE__ */ React17.createElement("div", { className: "flex items-center justify-center p-12" }, /* @__PURE__ */ React17.createElement("p", { className: "text-sm text-muted-foreground" }, "File is empty"))))), isEditingMode && /* @__PURE__ */ React17.createElement("div", { className: "mt-4 flex justify-end gap-2 border-t border-border pt-4" }, /* @__PURE__ */ React17.createElement(
      Button,
      {
        onClick: handleCancel,
        variant: "outline",
        size: "sm"
      },
      /* @__PURE__ */ React17.createElement(
        X3,
        {
          size: 16,
          className: "mr-1"
        }
      ),
      "Cancel"
    ), /* @__PURE__ */ React17.createElement(
      Button,
      {
        onClick: () => fileUpdate.trigger(),
        size: "sm",
        disabled: fileUpdate.isMutating || !fileName.trim() || !fileContent.trim() || !fileNameIsValid
      },
      fileUpdate.isMutating ? /* @__PURE__ */ React17.createElement(
        Loader24,
        {
          size: 16,
          className: "mr-1 animate-spin"
        }
      ) : /* @__PURE__ */ React17.createElement(
        Save2,
        {
          size: 16,
          className: "mr-1"
        }
      ),
      "Save"
    )))
  );
});
FileViewDialog2.displayName = "FileViewDialog";

// src/components/MarkdownContent.tsx
import React18 from "react";
import ReactMarkdown2 from "react-markdown";
import remarkGfm2 from "remark-gfm";
import { Prism as SyntaxHighlighter4 } from "react-syntax-highlighter";
import { oneDark as oneDark4 } from "react-syntax-highlighter/dist/esm/styles/prism";
var MarkdownContent2 = React18.memo(
  ({ content, className = "" }) => {
    return /* @__PURE__ */ React18.createElement(
      "div",
      {
        className: cn(
          "prose min-w-0 max-w-full overflow-hidden break-words text-sm leading-relaxed text-inherit [&_h1:first-child]:mt-0 [&_h1]:mb-4 [&_h1]:mt-6 [&_h1]:font-semibold [&_h2:first-child]:mt-0 [&_h2]:mb-4 [&_h2]:mt-6 [&_h2]:font-semibold [&_h3:first-child]:mt-0 [&_h3]:mb-4 [&_h3]:mt-6 [&_h3]:font-semibold [&_h4:first-child]:mt-0 [&_h4]:mb-4 [&_h4]:mt-6 [&_h4]:font-semibold [&_h5:first-child]:mt-0 [&_h5]:mb-4 [&_h5]:mt-6 [&_h5]:font-semibold [&_h6:first-child]:mt-0 [&_h6]:mb-4 [&_h6]:mt-6 [&_h6]:font-semibold [&_p:last-child]:mb-0 [&_p]:mb-4",
          className
        )
      },
      /* @__PURE__ */ React18.createElement(
        ReactMarkdown2,
        {
          remarkPlugins: [remarkGfm2],
          components: {
            code(_a) {
              var _b = _a, {
                inline,
                className: className2,
                children
              } = _b, props = __objRest(_b, [
                "inline",
                "className",
                "children"
              ]);
              const match = /language-(\w+)/.exec(className2 || "");
              return !inline && match ? /* @__PURE__ */ React18.createElement(
                SyntaxHighlighter4,
                {
                  style: oneDark4,
                  language: match[1],
                  PreTag: "div",
                  className: "max-w-full rounded-md text-sm",
                  wrapLines: true,
                  wrapLongLines: true,
                  lineProps: {
                    style: {
                      wordBreak: "break-all",
                      whiteSpace: "pre-wrap",
                      overflowWrap: "break-word"
                    }
                  },
                  customStyle: {
                    margin: 0,
                    maxWidth: "100%",
                    overflowX: "auto",
                    fontSize: "0.875rem"
                  }
                },
                String(children).replace(/\n$/, "")
              ) : /* @__PURE__ */ React18.createElement(
                "code",
                __spreadValues({
                  className: "bg-surface rounded-sm px-1 py-0.5 font-mono text-[0.9em]"
                }, props),
                children
              );
            },
            pre({ children }) {
              return /* @__PURE__ */ React18.createElement("div", { className: "my-4 max-w-full overflow-hidden last:mb-0" }, children);
            },
            a({
              href,
              children
            }) {
              return /* @__PURE__ */ React18.createElement(
                "a",
                {
                  href,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "text-primary no-underline hover:underline"
                },
                children
              );
            },
            blockquote({ children }) {
              return /* @__PURE__ */ React18.createElement("blockquote", { className: "text-primary/50 my-4 border-l-4 border-border pl-4 italic" }, children);
            },
            ul({ children }) {
              return /* @__PURE__ */ React18.createElement("ul", { className: "my-4 pl-6 [&>li:last-child]:mb-0 [&>li]:mb-1" }, children);
            },
            ol({ children }) {
              return /* @__PURE__ */ React18.createElement("ol", { className: "my-4 pl-6 [&>li:last-child]:mb-0 [&>li]:mb-1" }, children);
            },
            table({ children }) {
              return /* @__PURE__ */ React18.createElement("div", { className: "my-4 overflow-x-auto" }, /* @__PURE__ */ React18.createElement("table", { className: "[&_th]:bg-surface w-full border-collapse [&_td]:border [&_td]:border-border [&_td]:p-2 [&_th]:border [&_th]:border-border [&_th]:p-2 [&_th]:text-left [&_th]:font-semibold" }, children));
            }
          }
        },
        content
      )
    );
  }
);
MarkdownContent2.displayName = "MarkdownContent";

// src/components/SubAgentIndicator.tsx
import React19 from "react";
import { ChevronDown as ChevronDown5, ChevronUp as ChevronUp4 } from "lucide-react";
var SubAgentIndicator2 = React19.memo(
  ({ subAgent, onClick, isExpanded = true }) => {
    return /* @__PURE__ */ React19.createElement("div", { className: "w-fit max-w-[70vw] overflow-hidden rounded-lg border-none bg-card shadow-none outline-none" }, /* @__PURE__ */ React19.createElement(
      Button,
      {
        variant: "ghost",
        size: "sm",
        onClick,
        className: "flex w-full items-center justify-between gap-2 border-none px-4 py-2 text-left shadow-none outline-none transition-colors duration-200"
      },
      /* @__PURE__ */ React19.createElement("div", { className: "flex w-full items-center justify-between gap-2" }, /* @__PURE__ */ React19.createElement("div", { className: "flex items-center gap-2" }, /* @__PURE__ */ React19.createElement("span", { className: "font-sans text-[15px] font-bold leading-[140%] tracking-[-0.6px] text-[#3F3F46]" }, subAgent.subAgentName)), isExpanded ? /* @__PURE__ */ React19.createElement(
        ChevronUp4,
        {
          size: 14,
          className: "shrink-0 text-[#70707B]"
        }
      ) : /* @__PURE__ */ React19.createElement(
        ChevronDown5,
        {
          size: 14,
          className: "shrink-0 text-[#70707B]"
        }
      ))
    ));
  }
);
SubAgentIndicator2.displayName = "SubAgentIndicator";

// src/components/TasksFilesSidebar.tsx
import React20, {
  useMemo as useMemo10,
  useCallback as useCallback10,
  useState as useState10,
  useEffect as useEffect8,
  useRef as useRef4
} from "react";
import {
  FileText as FileText4,
  CheckCircle as CheckCircle3,
  Circle as Circle3,
  Clock as Clock3,
  ChevronDown as ChevronDown6
} from "lucide-react";
function FilesPopover2({
  files,
  setFiles,
  editDisabled
}) {
  const [selectedFile, setSelectedFile] = useState10(null);
  const handleSaveFile = useCallback10(
    async (fileName, content) => {
      await setFiles(__spreadProps(__spreadValues({}, files), { [fileName]: content }));
      setSelectedFile({ path: fileName, content });
    },
    [files, setFiles]
  );
  return /* @__PURE__ */ React20.createElement(React20.Fragment, null, Object.keys(files).length === 0 ? /* @__PURE__ */ React20.createElement("div", { className: "flex h-full items-center justify-center p-4 text-center" }, /* @__PURE__ */ React20.createElement("p", { className: "text-xs text-muted-foreground" }, "No files created yet")) : /* @__PURE__ */ React20.createElement("div", { className: "grid grid-cols-[repeat(auto-fill,minmax(256px,1fr))] gap-2" }, Object.keys(files).map((file) => {
    const filePath = String(file);
    const rawContent = files[file];
    let fileContent;
    if (typeof rawContent === "object" && rawContent !== null && "content" in rawContent) {
      const contentArray = rawContent.content;
      if (Array.isArray(contentArray)) {
        fileContent = contentArray.join("\n");
      } else {
        fileContent = String(contentArray || "");
      }
    } else {
      fileContent = String(rawContent || "");
    }
    return /* @__PURE__ */ React20.createElement(
      "button",
      {
        key: filePath,
        type: "button",
        onClick: () => setSelectedFile({ path: filePath, content: fileContent }),
        className: "cursor-pointer space-y-1 truncate rounded-md border border-border px-2 py-3 shadow-sm transition-colors",
        style: {
          backgroundColor: "var(--color-file-button)"
        },
        onMouseEnter: (e) => {
          e.currentTarget.style.backgroundColor = "var(--color-file-button-hover)";
        },
        onMouseLeave: (e) => {
          e.currentTarget.style.backgroundColor = "var(--color-file-button)";
        }
      },
      /* @__PURE__ */ React20.createElement(
        FileText4,
        {
          size: 24,
          className: "mx-auto text-muted-foreground"
        }
      ),
      /* @__PURE__ */ React20.createElement("span", { className: "mx-auto block w-full truncate break-words text-center text-sm leading-relaxed text-foreground" }, filePath)
    );
  })), selectedFile && /* @__PURE__ */ React20.createElement(
    FileViewDialog,
    {
      file: selectedFile,
      onSaveFile: handleSaveFile,
      onClose: () => setSelectedFile(null),
      editDisabled
    }
  ));
}
var TasksFilesSidebar2 = React20.memo(({ todos, files, setFiles }) => {
  const { isLoading, interrupt } = useChatContext();
  const [tasksOpen, setTasksOpen] = useState10(false);
  const [filesOpen, setFilesOpen] = useState10(false);
  const prevTodosCount = useRef4(todos.length);
  const prevFilesCount = useRef4(Object.keys(files).length);
  useEffect8(() => {
    if (prevTodosCount.current === 0 && todos.length > 0) {
      setTasksOpen(true);
    }
    prevTodosCount.current = todos.length;
  }, [todos.length]);
  const filesCount = Object.keys(files).length;
  useEffect8(() => {
    if (prevFilesCount.current === 0 && filesCount > 0) {
      setFilesOpen(true);
    }
    prevFilesCount.current = filesCount;
  }, [filesCount]);
  const getStatusIcon2 = useCallback10((status) => {
    switch (status) {
      case "completed":
        return /* @__PURE__ */ React20.createElement(
          CheckCircle3,
          {
            size: 12,
            className: "text-success/80"
          }
        );
      case "in_progress":
        return /* @__PURE__ */ React20.createElement(
          Clock3,
          {
            size: 12,
            className: "text-warning/80"
          }
        );
      default:
        return /* @__PURE__ */ React20.createElement(
          Circle3,
          {
            size: 10,
            className: "text-tertiary/70"
          }
        );
    }
  }, []);
  const groupedTodos = useMemo10(() => {
    return {
      pending: todos.filter((t) => t.status === "pending"),
      in_progress: todos.filter((t) => t.status === "in_progress"),
      completed: todos.filter((t) => t.status === "completed")
    };
  }, [todos]);
  const groupedLabels = {
    pending: "Pending",
    in_progress: "In Progress",
    completed: "Completed"
  };
  return /* @__PURE__ */ React20.createElement("div", { className: "min-h-0 w-full flex-1" }, /* @__PURE__ */ React20.createElement("div", { className: "font-inter flex h-full w-full flex-col p-0" }, /* @__PURE__ */ React20.createElement("div", { className: "flex min-h-0 flex-1 flex-col gap-2 overflow-hidden" }, /* @__PURE__ */ React20.createElement("div", { className: "flex items-center justify-between px-3 pb-1.5 pt-2" }, /* @__PURE__ */ React20.createElement("span", { className: "text-xs font-semibold tracking-wide text-zinc-600" }, "AGENT TASKS"), /* @__PURE__ */ React20.createElement(
    "button",
    {
      onClick: () => setTasksOpen((v) => !v),
      className: cn(
        "flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground transition-transform duration-200 hover:bg-muted",
        tasksOpen ? "rotate-180" : "rotate-0"
      ),
      "aria-label": "Toggle tasks panel"
    },
    /* @__PURE__ */ React20.createElement(ChevronDown6, { size: 14 })
  )), tasksOpen && /* @__PURE__ */ React20.createElement("div", { className: "bg-muted-secondary rounded-xl px-3 pb-2" }, /* @__PURE__ */ React20.createElement(ScrollArea, { className: "h-full" }, todos.length === 0 ? /* @__PURE__ */ React20.createElement("div", { className: "flex h-full items-center justify-center p-4 text-center" }, /* @__PURE__ */ React20.createElement("p", { className: "text-xs text-muted-foreground" }, "No tasks created yet")) : /* @__PURE__ */ React20.createElement("div", { className: "ml-1 p-0.5" }, Object.entries(groupedTodos).map(([status, todos2]) => /* @__PURE__ */ React20.createElement("div", { className: "mb-4" }, /* @__PURE__ */ React20.createElement("h3", { className: "mb-1 text-[10px] font-semibold uppercase tracking-wider text-tertiary" }, groupedLabels[status]), todos2.map((todo, index) => /* @__PURE__ */ React20.createElement(
    "div",
    {
      key: `${status}_${todo.id}_${index}`,
      className: "mb-1.5 flex items-start gap-2 rounded-sm p-1 text-sm"
    },
    getStatusIcon2(todo.status),
    /* @__PURE__ */ React20.createElement("span", { className: "flex-1 break-words leading-relaxed text-inherit" }, todo.content)
  ))))))), /* @__PURE__ */ React20.createElement("div", { className: "flex items-center justify-between px-3 pb-1.5 pt-2" }, /* @__PURE__ */ React20.createElement("span", { className: "text-xs font-semibold tracking-wide text-zinc-600" }, "FILE SYSTEM"), /* @__PURE__ */ React20.createElement(
    "button",
    {
      onClick: () => setFilesOpen((v) => !v),
      className: cn(
        "flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground transition-transform duration-200 hover:bg-muted",
        filesOpen ? "rotate-180" : "rotate-0"
      ),
      "aria-label": "Toggle files panel"
    },
    /* @__PURE__ */ React20.createElement(ChevronDown6, { size: 14 })
  )), filesOpen && /* @__PURE__ */ React20.createElement(
    FilesPopover2,
    {
      files,
      setFiles,
      editDisabled: isLoading === true || interrupt !== void 0
    }
  ))));
});
TasksFilesSidebar2.displayName = "TasksFilesSidebar";

// src/components/ToolCallBox.tsx
import React21, { useState as useState11, useMemo as useMemo11, useCallback as useCallback11, useEffect as useEffect9 } from "react";
import {
  ChevronDown as ChevronDown7,
  ChevronUp as ChevronUp5,
  Terminal as Terminal2,
  AlertCircle as AlertCircle2,
  Loader2 as Loader25,
  CircleCheckBigIcon as CircleCheckBigIcon2,
  StopCircle as StopCircle2
} from "lucide-react";
import { LoadExternalComponent as LoadExternalComponent2 } from "@langchain/langgraph-sdk/react-ui";
var ToolCallBox2 = React21.memo(
  ({ toolCall, uiComponent, stream, isInterrupted }) => {
    const [isExpanded, setIsExpanded] = useState11(false);
    const [expandedArgs, setExpandedArgs] = useState11(
      {}
    );
    const { name, args, result, status } = useMemo11(() => {
      const toolName = toolCall.name || "Unknown Tool";
      const toolArgs = toolCall.args || "{}";
      let parsedArgs = {};
      try {
        parsedArgs = typeof toolArgs === "string" ? JSON.parse(toolArgs) : toolArgs;
      } catch (e) {
        parsedArgs = { raw: toolArgs };
      }
      const toolResult = toolCall.result || null;
      const toolStatus = isInterrupted ? "interrupted" : toolCall.status || "completed";
      return {
        name: toolName,
        args: parsedArgs,
        result: toolResult,
        status: toolStatus
      };
    }, [toolCall, isInterrupted]);
    const statusIcon = useMemo11(() => {
      switch (status) {
        case "completed":
          return /* @__PURE__ */ React21.createElement(CircleCheckBigIcon2, null);
        case "error":
          return /* @__PURE__ */ React21.createElement(
            AlertCircle2,
            {
              size: 14,
              className: "text-destructive"
            }
          );
        case "pending":
          return /* @__PURE__ */ React21.createElement(
            Loader25,
            {
              size: 14,
              className: "animate-spin"
            }
          );
        case "interrupted":
          return /* @__PURE__ */ React21.createElement(
            StopCircle2,
            {
              size: 14,
              className: "text-orange-500"
            }
          );
        default:
          return /* @__PURE__ */ React21.createElement(
            Terminal2,
            {
              size: 14,
              className: "text-muted-foreground"
            }
          );
      }
    }, [status]);
    const toggleExpanded = useCallback11(() => {
      setIsExpanded((prev) => !prev);
    }, []);
    const toggleArgExpanded = useCallback11((argKey) => {
      setExpandedArgs((prev) => __spreadProps(__spreadValues({}, prev), {
        [argKey]: !prev[argKey]
      }));
    }, []);
    const hasContent = result || Object.keys(args).length > 0;
    useEffect9(() => {
      if (status === "interrupted" && hasContent) {
        setIsExpanded(true);
      }
    }, [status, hasContent]);
    return /* @__PURE__ */ React21.createElement(
      "div",
      {
        className: cn(
          "w-full overflow-hidden rounded-lg border-none shadow-none outline-none transition-colors duration-200 hover:bg-accent",
          isExpanded && hasContent && "bg-accent"
        )
      },
      /* @__PURE__ */ React21.createElement(
        Button,
        {
          variant: "ghost",
          size: "sm",
          onClick: toggleExpanded,
          className: cn(
            "flex w-full items-center justify-between gap-2 border-none px-2 py-2 text-left shadow-none outline-none focus-visible:ring-0 focus-visible:ring-offset-0 disabled:cursor-default"
          ),
          disabled: !hasContent
        },
        /* @__PURE__ */ React21.createElement("div", { className: "flex w-full items-center justify-between gap-2" }, /* @__PURE__ */ React21.createElement("div", { className: "flex items-center gap-2" }, statusIcon, /* @__PURE__ */ React21.createElement("span", { className: "text-[15px] font-medium tracking-[-0.6px] text-foreground" }, name)), hasContent && (isExpanded ? /* @__PURE__ */ React21.createElement(
          ChevronUp5,
          {
            size: 14,
            className: "shrink-0 text-muted-foreground"
          }
        ) : /* @__PURE__ */ React21.createElement(
          ChevronDown7,
          {
            size: 14,
            className: "shrink-0 text-muted-foreground"
          }
        )))
      ),
      isExpanded && hasContent && /* @__PURE__ */ React21.createElement("div", { className: "px-4 pb-4" }, uiComponent && stream ? /* @__PURE__ */ React21.createElement("div", { className: "mt-4" }, /* @__PURE__ */ React21.createElement(
        LoadExternalComponent2,
        {
          key: uiComponent.id,
          stream,
          message: uiComponent,
          namespace: "deepagent",
          meta: { status, args, result: result != null ? result : "No Result Yet" }
        }
      )) : /* @__PURE__ */ React21.createElement(React21.Fragment, null, Object.keys(args).length > 0 && /* @__PURE__ */ React21.createElement("div", { className: "mt-4" }, /* @__PURE__ */ React21.createElement("h4", { className: "mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground" }, "Arguments"), /* @__PURE__ */ React21.createElement("div", { className: "space-y-2" }, Object.entries(args).map(([key, value]) => /* @__PURE__ */ React21.createElement(
        "div",
        {
          key,
          className: "rounded-sm border border-border"
        },
        /* @__PURE__ */ React21.createElement(
          "button",
          {
            onClick: () => toggleArgExpanded(key),
            className: "flex w-full items-center justify-between bg-muted/30 p-2 text-left text-xs font-medium transition-colors hover:bg-muted/50"
          },
          /* @__PURE__ */ React21.createElement("span", { className: "font-mono" }, key),
          expandedArgs[key] ? /* @__PURE__ */ React21.createElement(
            ChevronUp5,
            {
              size: 12,
              className: "text-muted-foreground"
            }
          ) : /* @__PURE__ */ React21.createElement(
            ChevronDown7,
            {
              size: 12,
              className: "text-muted-foreground"
            }
          )
        ),
        expandedArgs[key] && /* @__PURE__ */ React21.createElement("div", { className: "border-t border-border bg-muted/20 p-2" }, /* @__PURE__ */ React21.createElement("pre", { className: "m-0 overflow-x-auto whitespace-pre-wrap break-all font-mono text-xs leading-6 text-foreground" }, typeof value === "string" ? value : JSON.stringify(value, null, 2)))
      )))), result && /* @__PURE__ */ React21.createElement("div", { className: "mt-4" }, /* @__PURE__ */ React21.createElement("h4", { className: "mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground" }, "Result"), /* @__PURE__ */ React21.createElement("pre", { className: "m-0 overflow-x-auto whitespace-pre-wrap break-all rounded-sm border border-border bg-muted/40 p-2 font-mono text-xs leading-7 text-foreground" }, typeof result === "string" ? result : JSON.stringify(result, null, 2)))))
    );
  }
);
ToolCallBox2.displayName = "ToolCallBox";

// src/hooks/useChat.ts
import { useCallback as useCallback12 } from "react";
import { useStream as useStream2 } from "@langchain/langgraph-sdk/react";
import { v4 as uuidv43 } from "uuid";
import { useQueryState as useQueryState4 } from "nuqs";
function useChat2({
  activeAssistant,
  onHistoryRevalidate,
  thread
}) {
  var _a, _b;
  const [threadId, setThreadId] = useQueryState4("threadId");
  const client = useClient();
  const stream = useStream2({
    assistantId: (activeAssistant == null ? void 0 : activeAssistant.assistant_id) || "",
    client: client != null ? client : void 0,
    reconnectOnMount: true,
    threadId: threadId != null ? threadId : null,
    onThreadId: setThreadId,
    defaultHeaders: { "x-auth-scheme": "langsmith" },
    // Revalidate thread list when stream finishes, errors, or creates new thread
    onFinish: onHistoryRevalidate,
    onError: onHistoryRevalidate,
    onCreated: onHistoryRevalidate,
    experimental_thread: thread
  });
  const sendMessage = useCallback12(
    (content) => {
      var _a2;
      const newMessage = { id: uuidv43(), type: "human", content };
      stream.submit(
        { messages: [newMessage] },
        {
          optimisticValues: (prev) => {
            var _a3;
            return {
              messages: [...(_a3 = prev.messages) != null ? _a3 : [], newMessage]
            };
          },
          config: __spreadProps(__spreadValues({}, (_a2 = activeAssistant == null ? void 0 : activeAssistant.config) != null ? _a2 : {}), { recursion_limit: 100 })
        }
      );
      onHistoryRevalidate == null ? void 0 : onHistoryRevalidate();
    },
    [stream, activeAssistant == null ? void 0 : activeAssistant.config, onHistoryRevalidate]
  );
  const runSingleStep = useCallback12(
    (messages, checkpoint, isRerunningSubagent, optimisticMessages) => {
      if (checkpoint) {
        stream.submit(void 0, __spreadValues(__spreadProps(__spreadValues({}, optimisticMessages ? { optimisticValues: { messages: optimisticMessages } } : {}), {
          config: activeAssistant == null ? void 0 : activeAssistant.config,
          checkpoint
        }), isRerunningSubagent ? { interruptAfter: ["tools"] } : { interruptBefore: ["tools"] }));
      } else {
        stream.submit(
          { messages },
          { config: activeAssistant == null ? void 0 : activeAssistant.config, interruptBefore: ["tools"] }
        );
      }
    },
    [stream, activeAssistant == null ? void 0 : activeAssistant.config]
  );
  const setFiles = useCallback12(
    async (files) => {
      if (!threadId) return;
      await client.threads.updateState(threadId, { values: { files } });
    },
    [client, threadId]
  );
  const continueStream = useCallback12(
    (hasTaskToolCall) => {
      stream.submit(void 0, __spreadValues({
        config: __spreadProps(__spreadValues({}, (activeAssistant == null ? void 0 : activeAssistant.config) || {}), {
          recursion_limit: 100
        })
      }, hasTaskToolCall ? { interruptAfter: ["tools"] } : { interruptBefore: ["tools"] }));
      onHistoryRevalidate == null ? void 0 : onHistoryRevalidate();
    },
    [stream, activeAssistant == null ? void 0 : activeAssistant.config, onHistoryRevalidate]
  );
  const sendHumanResponse = useCallback12(
    (response) => {
      stream.submit(null, { command: { resume: response } });
      onHistoryRevalidate == null ? void 0 : onHistoryRevalidate();
    },
    [stream, onHistoryRevalidate]
  );
  const markCurrentThreadAsResolved = useCallback12(() => {
    stream.submit(null, { command: { goto: "__end__", update: null } });
    onHistoryRevalidate == null ? void 0 : onHistoryRevalidate();
  }, [stream, onHistoryRevalidate]);
  const stopStream = useCallback12(() => {
    stream.stop();
  }, [stream]);
  return {
    stream,
    todos: (_a = stream.values.todos) != null ? _a : [],
    files: (_b = stream.values.files) != null ? _b : {},
    email: stream.values.email,
    ui: stream.values.ui,
    setFiles,
    messages: stream.messages,
    isLoading: stream.isLoading,
    isThreadLoading: stream.isThreadLoading,
    interrupt: stream.interrupt,
    getMessagesMetadata: stream.getMessagesMetadata,
    sendMessage,
    runSingleStep,
    continueStream,
    stopStream,
    sendHumanResponse,
    markCurrentThreadAsResolved
  };
}

// src/hooks/useThreads.ts
import useSWRInfinite2 from "swr/infinite";
import { Client as Client3 } from "@langchain/langgraph-sdk";
var DEFAULT_PAGE_SIZE2 = 20;
function useThreads2(props) {
  const pageSize = props.limit || DEFAULT_PAGE_SIZE2;
  return useSWRInfinite2(
    (pageIndex, previousPageData) => {
      const config = getConfig();
      const apiKey = (config == null ? void 0 : config.langsmithApiKey) || process.env.NEXT_PUBLIC_LANGSMITH_API_KEY || "";
      if (!config || !apiKey) {
        return null;
      }
      if (previousPageData && previousPageData.length === 0) {
        return null;
      }
      return {
        kind: "threads",
        pageIndex,
        pageSize,
        deploymentUrl: config.deploymentUrl,
        assistantId: config.assistantId,
        apiKey,
        status: props == null ? void 0 : props.status
      };
    },
    async ({
      deploymentUrl,
      assistantId,
      apiKey,
      status,
      pageIndex,
      pageSize: pageSize2
    }) => {
      const client = new Client3({
        apiUrl: deploymentUrl,
        defaultHeaders: {
          "X-Api-Key": apiKey
        }
      });
      const threads = await client.threads.search({
        limit: pageSize2,
        offset: pageIndex * pageSize2,
        sortBy: "updated_at",
        sortOrder: "desc",
        status,
        metadata: { assistant_id: assistantId }
      });
      return threads.map((thread) => {
        var _a, _b;
        let title = "Untitled Thread";
        let description = "";
        try {
          if (thread.values && typeof thread.values === "object") {
            const values = thread.values;
            const firstHumanMessage = values.messages.find(
              (m) => m.type === "human"
            );
            if (firstHumanMessage == null ? void 0 : firstHumanMessage.content) {
              const content = typeof firstHumanMessage.content === "string" ? firstHumanMessage.content : ((_a = firstHumanMessage.content[0]) == null ? void 0 : _a.text) || "";
              title = content.slice(0, 50) + (content.length > 50 ? "..." : "");
            }
            const firstAiMessage = values.messages.find(
              (m) => m.type === "ai"
            );
            if (firstAiMessage == null ? void 0 : firstAiMessage.content) {
              const content = typeof firstAiMessage.content === "string" ? firstAiMessage.content : ((_b = firstAiMessage.content[0]) == null ? void 0 : _b.text) || "";
              description = content.slice(0, 100);
            }
          }
        } catch (e) {
          title = `Thread ${thread.thread_id.slice(0, 8)}`;
        }
        return {
          id: thread.thread_id,
          updatedAt: new Date(thread.updated_at),
          status: thread.status,
          title,
          description,
          assistantId
        };
      });
    },
    {
      revalidateFirstPage: true,
      revalidateOnFocus: true
    }
  );
}

// src/utils/utils.ts
import { clsx as clsx3 } from "clsx";
import { twMerge as twMerge3 } from "tailwind-merge";
function cn2(...inputs) {
  return twMerge3(clsx3(inputs));
}
function extractStringFromMessageContent2(message) {
  return typeof message.content === "string" ? message.content : Array.isArray(message.content) ? message.content.filter(
    (c) => typeof c === "object" && c !== null && "type" in c && c.type === "text" || typeof c === "string"
  ).map(
    (c) => typeof c === "string" ? c : typeof c === "object" && c !== null && "text" in c ? c.text || "" : ""
  ).join("") : "";
}
function isPreparingToCallTaskTool2(messages) {
  var _a;
  const lastMessage = messages[messages.length - 1];
  return lastMessage.type === "ai" && ((_a = lastMessage.tool_calls) == null ? void 0 : _a.some(
    (call) => call.name === "task"
  )) || false;
}
export {
  ChatInterface,
  ChatMessage2 as ChatMessage,
  ChatProvider,
  ClientProvider,
  ConfigDialog,
  FileViewDialog2 as FileViewDialog,
  MarkdownContent2 as MarkdownContent,
  SubAgentIndicator2 as SubAgentIndicator,
  TasksFilesSidebar2 as TasksFilesSidebar,
  ThreadList,
  ToolCallBox2 as ToolCallBox,
  cn2 as cn,
  extractStringFromMessageContent2 as extractStringFromMessageContent,
  getConfig,
  isPreparingToCallTaskTool2 as isPreparingToCallTaskTool,
  saveConfig,
  useChat2 as useChat,
  useThreads2 as useThreads
};
