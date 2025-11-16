import React, { useState, useCallback } from "react";
import { FileText } from "lucide-react";
import type { FileItem } from "../types/types";
import { FileViewDialog } from "./FileViewDialog";

interface FileBrowserProps {
  files: Record<string, string>;
  onSaveFile?: (fileName: string, content: string) => Promise<void>;
  editDisabled?: boolean;
  className?: string;
  gridCols?: number;
}

export const FileBrowser: React.FC<FileBrowserProps> = ({
  files,
  onSaveFile,
  editDisabled = false,
  className,
  gridCols = 3,
}) => {
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);

  const handleSaveFile = useCallback(
    async (fileName: string, content: string) => {
      if (onSaveFile) {
        await onSaveFile(fileName, content);
      }
      setSelectedFile({ path: fileName, content });
    },
    [onSaveFile]
  );

  const handleFileClick = useCallback((filePath: string, content: string) => {
    setSelectedFile({ path: filePath, content });
  }, []);

  if (Object.keys(files).length === 0) {
    return (
      <div className="flex h-full items-center justify-center p-4 text-center">
        <p className="text-xs text-muted-foreground">No files created yet</p>
      </div>
    );
  }

  return (
    <>
      <div
        className={`grid gap-2`}
        style={{
          gridTemplateColumns: `repeat(auto-fill, minmax(${
            256 / gridCols
          }px, 1fr))`,
        }}
      >
        {Object.keys(files).map((file) => {
          const filePath = String(file);
          const rawContent = files[file];
          let fileContent: string;

          if (
            typeof rawContent === "object" &&
            rawContent !== null &&
            "content" in rawContent
          ) {
            const contentArray = (rawContent as { content: unknown }).content;
            if (Array.isArray(contentArray)) {
              fileContent = contentArray.join("\n");
            } else {
              fileContent = String(contentArray || "");
            }
          } else {
            fileContent = String(rawContent || "");
          }

          return (
            <button
              key={filePath}
              type="button"
              onClick={() => handleFileClick(filePath, fileContent)}
              className="cursor-pointer space-y-1 truncate rounded-md border border-border px-2 py-3 shadow-sm transition-colors hover:bg-muted"
              style={{
                backgroundColor: "var(--color-file-button)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  "var(--color-file-button-hover)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor =
                  "var(--color-file-button)";
              }}
            >
              <FileText
                size={24}
                className="mx-auto text-muted-foreground"
              />
              <span className="mx-auto block w-full truncate break-words text-center text-sm leading-relaxed text-foreground">
                {filePath}
              </span>
            </button>
          );
        })}
      </div>

      {selectedFile && (
        <FileViewDialog
          file={selectedFile}
          onSaveFile={handleSaveFile}
          onClose={() => setSelectedFile(null)}
          editDisabled={editDisabled}
        />
      )}
    </>
  );
};
