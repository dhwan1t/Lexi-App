'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, Type, Loader2, X } from 'lucide-react'
import { useTextStore } from '@/store/textStore'
import { FileUpload } from '@/types'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface TextInputProps {
  onTextProcessed?: () => void
}

export default function TextInput({ onTextProcessed }: TextInputProps) {
  const { setText } = useTextStore()
  const [inputText, setInputText] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [uploadedFiles, setUploadedFiles] = useState<FileUpload[]>([])

  const processFile = async (file: File): Promise<string> => {
    if (file.type === 'application/pdf') {
      // Process PDF using API route
      try {
        const formData = new FormData()
        formData.append('file', file)
        
        const response = await fetch('/api/extract-pdf', {
          method: 'POST',
          body: formData,
        })
        
        if (!response.ok) {
          const error = await response.json()
          throw new Error(error.error || 'Failed to extract PDF content')
        }
        
        const data = await response.json()
        return data.text
      } catch (error: any) {
        throw new Error('Failed to process PDF: ' + (error?.message || 'Unknown error'))
      }
    }
    
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      
      reader.onload = async (e) => {
        const content = e.target?.result as string
        
        if (file.type === 'text/plain') {
          resolve(content)
        } else if (file.name.endsWith('.docx')) {
          // Use mammoth for DOCX processing (browser-compatible)
          try {
            const mammoth = await import('mammoth')
            const arrayBuffer = await file.arrayBuffer()
            const result = await mammoth.extractRawText({ arrayBuffer })
            resolve(result.value)
          } catch (error: any) {
            reject(new Error('Failed to parse DOCX file: ' + (error?.message || 'Unknown error')))
          }
        } else {
          resolve(content)
        }
      }
      
      reader.onerror = () => reject(new Error('Failed to read file'))
      reader.readAsText(file)
    })
  }

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setIsProcessing(true)
    
    try {
      const filePromises = acceptedFiles.map(async (file) => {
        const content = await processFile(file)
        const fileUpload: FileUpload = {
          file,
          type: file.type === 'text/plain' ? 'txt' : 
                file.type === 'application/pdf' ? 'pdf' : 'docx',
          content,
        }
        return fileUpload
      })

      const processedFiles = await Promise.all(filePromises)
      setUploadedFiles(prev => [...prev, ...processedFiles])
      
      // Combine all file contents
      const combinedText = processedFiles.map(f => f.content).join('\n\n')
      if (combinedText.trim()) {
        setInputText(prev => prev ? `${prev}\n\n${combinedText}` : combinedText)
      }
    } catch (error) {
      console.error('Error processing files:', error)
    } finally {
      setIsProcessing(false)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/plain': ['.txt'],
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    maxFiles: 5,
  })

  const handleProcessText = () => {
    if (inputText.trim()) {
      setText(inputText)
      onTextProcessed?.()
    }
  }

  const handleClearText = () => {
    setInputText('')
    setUploadedFiles([])
    setText('')
  }

  const removeFile = (indexToRemove: number) => {
    setUploadedFiles(prev => prev.filter((_, index) => index !== indexToRemove))
  }

  return (
    <div className="space-y-4 md:space-y-6">
      {/* File Upload Area */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload Documents
          </CardTitle>
          <CardDescription>
            Drag and drop files or click to browse. Supports PDF, DOCX, and TXT files.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-6 md:p-8 text-center transition-all cursor-pointer ${
              isDragActive
                ? 'border-primary bg-primary/5 scale-[1.02]'
                : 'border-muted-foreground/25 hover:border-muted-foreground/50 hover:bg-muted/50'
            }`}
          >
            <input {...getInputProps()} />
            <div className="flex flex-col items-center space-y-3 md:space-y-4">
              {isProcessing ? (
                <Loader2 className="h-8 w-8 md:h-12 md:w-12 text-primary animate-spin" />
              ) : (
                <Upload className="h-8 w-8 md:h-12 md:w-12 text-muted-foreground" />
              )}
              <div className="space-y-1">
                <p className="text-sm md:text-base font-medium">
                  {isProcessing ? 'Processing files...' : 'Drop files here or click to upload'}
                </p>
                <p className="text-xs md:text-sm text-muted-foreground">
                  Maximum file size: 10MB
                </p>
              </div>
            </div>
          </div>

          {/* Uploaded Files List */}
          {uploadedFiles.length > 0 && (
            <div className="mt-4 space-y-2">
              <h4 className="text-sm font-medium">Uploaded Files:</h4>
              <div className="space-y-2">
                {uploadedFiles.map((fileUpload, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex items-center space-x-3 min-w-0 flex-1">
                      <FileText className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium truncate">{fileUpload.file.name}</p>
                        <p className="text-xs text-muted-foreground uppercase">{fileUpload.type}</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeFile(index)}
                      className="h-8 w-8 p-0 flex-shrink-0"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Text Input Area */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg flex items-center gap-2">
            <Type className="h-5 w-5" />
            Direct Text Input
          </CardTitle>
          <CardDescription>
            Paste or type your text directly for instant processing.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste your text here for dyslexia-friendly formatting..."
            className="min-h-[200px] md:min-h-[250px] resize-none"
          />
          
          {/* Character count */}
          <div className="flex justify-between items-center text-xs text-muted-foreground">
            <span>{inputText.length} characters</span>
            <span>{inputText.split(/\s+/).filter(word => word.length > 0).length} words</span>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <Button
          onClick={handleProcessText}
          disabled={!inputText.trim()}
          className="flex-1 h-11"
          size="lg"
        >
          Process Text for Enhanced Reading
        </Button>
        
        <Button
          onClick={handleClearText}
          variant="outline"
          className="sm:w-auto h-11"
          size="lg"
        >
          Clear All
        </Button>
      </div>

      {/* Quick Start Examples */}
      <Card className="bg-primary/5 border-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Quick Start</CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            variant="link"
            onClick={() => setInputText("The quick brown fox jumps over the lazy dog. This sentence contains every letter of the alphabet and is commonly used for testing fonts and readability. Reading should be accessible to everyone, regardless of learning differences. Our dyslexia-friendly features help improve comprehension and reduce reading fatigue through better typography, spacing, and visual aids.")}
            className="h-auto p-0 text-left justify-start text-wrap"
          >
            Load sample text for testing →
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
