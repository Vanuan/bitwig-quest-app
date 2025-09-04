"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Copy, Check } from "lucide-react";
import type { QuestContent } from "@/lib/types";
import { InteractiveElements } from "./InteractiveElements";
import type { JSX } from "react/jsx-runtime";

interface QuestContentRendererProps {
  content: QuestContent;
  onInteractiveComplete: (elementId: string) => void;
  completedInteractives: Set<string>;
}

export function QuestContent({
  content,
  onInteractiveComplete,
  completedInteractives,
}: QuestContentRendererProps) {
  const [expandedCodeBlocks, setExpandedCodeBlocks] = useState<Set<number>>(
    new Set(),
  );
  const [copiedBlocks, setCopiedBlocks] = useState<Set<number>>(new Set());

  const toggleCodeBlock = (index: number) => {
    setExpandedCodeBlocks((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  const copyCodeBlock = async (code: string, index: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedBlocks((prev) => new Set([...prev, index]));
      setTimeout(() => {
        setCopiedBlocks((prev) => {
          const newSet = new Set(prev);
          newSet.delete(index);
          return newSet;
        });
      }, 2000);
    } catch (err) {
      console.error("Failed to copy code:", err);
    }
  };

  const renderMarkdownContent = (text: string) => {
    // Simple markdown parsing for headers, bold, code blocks, and lists
    const lines = text.split("\n");
    const elements: JSX.Element[] = [];
    let currentIndex = 0;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Headers
      if (line.startsWith("# ")) {
        elements.push(
          <h1
            key={currentIndex++}
            className="text-2xl font-bold text-white mb-4 mt-6"
          >
            {line.substring(2)}
          </h1>,
        );
      } else if (line.startsWith("## ")) {
        elements.push(
          <h2
            key={currentIndex++}
            className="text-xl font-bold text-white mb-3 mt-5"
          >
            {line.substring(3)}
          </h2>,
        );
      } else if (line.startsWith("### ")) {
        elements.push(
          <h3
            key={currentIndex++}
            className="text-lg font-bold text-white mb-2 mt-4"
          >
            {line.substring(4)}
          </h3>,
        );
      }
      // Lists
      else if (line.startsWith("- ")) {
        const listItems = [line];
        let j = i + 1;
        while (j < lines.length && lines[j].startsWith("- ")) {
          listItems.push(lines[j]);
          j++;
        }
        elements.push(
          <ul
            key={currentIndex++}
            className="list-disc list-inside text-gray-300 mb-4 space-y-1"
          >
            {listItems.map((item, idx) => (
              <li key={idx}>{item.substring(2)}</li>
            ))}
          </ul>,
        );
        i = j - 1;
      }
      // Regular paragraphs
      else if (line.trim()) {
        // Handle bold text
        const processedLine = line.replace(
          /\*\*(.*?)\*\*/g,
          "<strong>$1</strong>",
        );
        elements.push(
          <p
            key={currentIndex++}
            className="text-gray-300 mb-3 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: processedLine }}
          />,
        );
      }
      // Empty lines
      else {
        elements.push(<div key={currentIndex++} className="mb-2" />);
      }
    }

    return elements;
  };

  return (
    <div className="space-y-6">
      {/* Text Content */}
      {content.text && (
        <div className="prose prose-invert max-w-none">
          {renderMarkdownContent(content.text)}
        </div>
      )}

      {/* Media Content */}
      {content.media?.map((media, index) => (
        <div
          key={index}
          className="bg-gray-800 rounded-lg p-4 border border-gray-600"
        >
          <div className="text-center">
            <div className="text-sm text-gray-400 mb-2">
              📷 {media.caption || media.alt}
            </div>
            <div className="bg-gray-700 rounded h-48 flex items-center justify-center relative overflow-hidden">
              {media.type === "image" ? (
                <div className="text-gray-500 text-center">
                  <div className="text-4xl mb-2">🖼️</div>
                  <div className="text-sm">Image: {media.url}</div>
                  {media.placeholder && (
                    <div className="text-xs mt-1">{media.placeholder}</div>
                  )}
                </div>
              ) : media.type === "video" ? (
                <div className="text-gray-500 text-center">
                  <div className="text-4xl mb-2">🎥</div>
                  <div className="text-sm">Video: {media.url}</div>
                  {media.placeholder && (
                    <div className="text-xs mt-1">{media.placeholder}</div>
                  )}
                </div>
              ) : (
                <div className="text-gray-500 text-center">
                  <div className="text-4xl mb-2">🔊</div>
                  <div className="text-sm">Audio: {media.url}</div>
                  {media.placeholder && (
                    <div className="text-xs mt-1">{media.placeholder}</div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ))}

      {/* Code Blocks */}
      {content.codeBlocks?.map((codeBlock, index) => {
        const isExpanded = expandedCodeBlocks.has(index);
        const isCopied = copiedBlocks.has(index);
        const lines = codeBlock.code.split("\n");
        const shouldCollapse = lines.length > 10;

        return (
          <div
            key={index}
            className="bg-gray-800 rounded-lg border border-gray-600 overflow-hidden"
          >
            <div className="flex items-center justify-between p-3 bg-gray-750 border-b border-gray-600">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-300">
                  {codeBlock.language.toUpperCase()}
                </span>
                {codeBlock.filename && (
                  <span className="text-xs text-gray-400">
                    • {codeBlock.filename}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => copyCodeBlock(codeBlock.code, index)}
                  className="p-1 hover:bg-gray-600 rounded transition-all"
                  title="Copy code"
                >
                  {isCopied ? (
                    <Check className="w-4 h-4 text-green-400" />
                  ) : (
                    <Copy className="w-4 h-4 text-gray-400" />
                  )}
                </button>
                {shouldCollapse && (
                  <button
                    onClick={() => toggleCodeBlock(index)}
                    className="p-1 hover:bg-gray-600 rounded transition-all"
                    title={isExpanded ? "Collapse" : "Expand"}
                  >
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    )}
                  </button>
                )}
              </div>
            </div>

            {codeBlock.caption && (
              <div className="px-3 py-2 text-sm text-gray-400 bg-gray-750">
                {codeBlock.caption}
              </div>
            )}

            <div className="relative">
              <pre
                className={`p-4 text-sm overflow-x-auto bg-gray-900 ${
                  shouldCollapse && !isExpanded
                    ? "max-h-48 overflow-hidden"
                    : ""
                }`}
              >
                <code className="text-gray-100">{codeBlock.code}</code>
              </pre>

              {shouldCollapse && !isExpanded && (
                <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-gray-900 to-transparent pointer-events-none" />
              )}
            </div>
          </div>
        );
      })}

      {/* Interactive Elements */}
      {content.interactive && content.interactive.length > 0 && (
        <div className="space-y-4">
          <h4 className="text-lg font-bold text-white">Interactive Elements</h4>
          <InteractiveElements
            elements={content.interactive}
            onElementComplete={onInteractiveComplete}
            completedElements={completedInteractives}
          />
        </div>
      )}
    </div>
  );
}
