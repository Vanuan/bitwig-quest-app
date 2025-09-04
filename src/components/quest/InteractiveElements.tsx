"use client"

import { useState } from "react"
import { CheckCircle, Circle, Upload, Play, Volume2 } from "lucide-react"
import type { InteractiveElement } from "@/lib/types"

interface InteractiveElementsProps {
  elements: InteractiveElement[]
  onElementComplete: (elementId: string) => void
  completedElements: Set<string>
}

export function InteractiveElements({ elements, onElementComplete, completedElements }: InteractiveElementsProps) {
  const [checklistStates, setChecklistStates] = useState<Record<string, Record<string, boolean>>>({})
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, File[]>>({})

  const handleChecklistChange = (elementId: string, itemId: string, checked: boolean) => {
    setChecklistStates((prev) => ({
      ...prev,
      [elementId]: {
        ...prev[elementId],
        [itemId]: checked,
      },
    }))

    // Check if all items are completed
    const element = elements.find((e) => e.id === elementId)
    if (element?.config.items) {
      const allCompleted = element.config.items.every(
        (item: any) => checklistStates[elementId]?.[item.id] || (itemId === item.id && checked),
      )
      if (allCompleted) {
        onElementComplete(elementId)
      }
    }
  }

  const handleFileUpload = (elementId: string, files: FileList) => {
    const fileArray = Array.from(files)
    setUploadedFiles((prev) => ({
      ...prev,
      [elementId]: fileArray,
    }))
    onElementComplete(elementId)
  }

  const renderElement = (element: InteractiveElement) => {
    const isCompleted = completedElements.has(element.id)

    switch (element.type) {
      case "checklist":
        return (
          <div key={element.id} className="bg-gray-800 rounded-lg p-4 border border-gray-600">
            <h4 className="font-bold text-white mb-3 flex items-center gap-2">
              {isCompleted ? (
                <CheckCircle className="w-5 h-5 text-green-400" />
              ) : (
                <Circle className="w-5 h-5 text-gray-400" />
              )}
              {element.config.title}
            </h4>
            <div className="space-y-2">
              {element.config.items?.map((item: any) => (
                <label key={item.id} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checklistStates[element.id]?.[item.id] || false}
                    onChange={(e) => handleChecklistChange(element.id, item.id, e.target.checked)}
                    className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500"
                  />
                  <span
                    className={`text-sm ${checklistStates[element.id]?.[item.id] ? "text-green-300 line-through" : "text-gray-300"}`}
                  >
                    {item.text}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )

      case "file-upload":
        return (
          <div key={element.id} className="bg-gray-800 rounded-lg p-4 border border-gray-600">
            <h4 className="font-bold text-white mb-3 flex items-center gap-2">
              {isCompleted ? (
                <CheckCircle className="w-5 h-5 text-green-400" />
              ) : (
                <Upload className="w-5 h-5 text-gray-400" />
              )}
              {element.config.title}
            </h4>
            <p className="text-sm text-gray-400 mb-3">{element.config.description}</p>

            {!isCompleted ? (
              <div className="border-2 border-dashed border-gray-600 rounded-lg p-6 text-center">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-400 mb-2">Drop your files here or click to browse</p>
                <input
                  type="file"
                  multiple={element.config.allowMultiple}
                  accept={element.config.acceptedTypes?.join(",")}
                  onChange={(e) => e.target.files && handleFileUpload(element.id, e.target.files)}
                  className="hidden"
                  id={`file-upload-${element.id}`}
                />
                <label
                  htmlFor={`file-upload-${element.id}`}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded cursor-pointer inline-block transition-all"
                >
                  Choose Files
                </label>
              </div>
            ) : (
              <div className="bg-green-900 bg-opacity-30 border border-green-500 rounded-lg p-3">
                <div className="flex items-center gap-2 text-green-400">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">Files uploaded successfully!</span>
                </div>
                {uploadedFiles[element.id] && (
                  <div className="mt-2 text-xs text-gray-400">
                    {uploadedFiles[element.id].map((file) => file.name).join(", ")}
                  </div>
                )}
              </div>
            )}
          </div>
        )

      case "simulator":
        return (
          <div key={element.id} className="bg-gray-800 rounded-lg p-4 border border-gray-600">
            <h4 className="font-bold text-white mb-3 flex items-center gap-2">
              {isCompleted ? (
                <CheckCircle className="w-5 h-5 text-green-400" />
              ) : (
                <Play className="w-5 h-5 text-gray-400" />
              )}
              {element.config.title}
            </h4>
            <p className="text-sm text-gray-400 mb-3">{element.config.description}</p>

            <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
              <div className="text-center text-gray-500 py-8">
                <Volume2 className="w-12 h-12 mx-auto mb-2" />
                <p>Interactive {element.config.simulatorType} Simulator</p>
                <p className="text-xs mt-1">Would integrate with Bitwig Studio or web audio</p>
              </div>
            </div>

            {!isCompleted && (
              <button
                onClick={() => onElementComplete(element.id)}
                className="mt-3 px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded transition-all"
              >
                Complete Simulation
              </button>
            )}
          </div>
        )

      default:
        return null
    }
  }

  return <div className="space-y-4">{elements.map(renderElement)}</div>
}
