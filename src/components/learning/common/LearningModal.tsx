'use client'

import { useState } from 'react'
import { ALPHABET_DATA } from '@/data/learningData'
import { NUMBER_DATA } from '@/data/learningData'

interface LearningModalProps {
  type: 'letter' | 'number'
  value: string
  initialLearned: boolean
  onClose: (learned: boolean) => void
  selectedFont: 'default' | 'lexend' | 'opendyslexic' | 'comic-neue'
  caseMode?: 'upper' | 'lower' // Only for letters
}

export function LearningModal({ type, value, onClose, selectedFont, initialLearned, caseMode = 'upper' }: LearningModalProps) {
  const letterData = type === 'letter' ? ALPHABET_DATA.find(d => d.letter === value) : null
  const numberData = type === 'number' ? NUMBER_DATA.find(n => n.number === value) : null
  const fontClass = selectedFont === 'default' ? '' :
    selectedFont === 'lexend' ? 'font-lexend' :
    selectedFont === 'opendyslexic' ? 'font-opendyslexic' : 'font-comic-neue'
  const [checked, setChecked] = useState<boolean>(initialLearned)

  const title = type === 'letter' ? 'Learn Letter' : 'Learn Number'
  const label = type === 'letter' ? "I've learned this letter" : "I've learned this number"
  const ariaLabel = type === 'letter' ? "I've learned this letter" : "I've learned this number"

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="learn-heading">
      <div className="absolute inset-0 bg-black/40" onClick={() => onClose(checked)} />
      <div className={`relative z-10 w-full max-w-sm rounded-xl bg-white dark:bg-gray-800 p-6 shadow-xl ${fontClass}`}>
        <h3 id="learn-heading" className="text-xl font-bold mb-3 text-gray-900 dark:text-gray-100">{title}</h3>
        {type === 'letter' && letterData ? (
          <>
            <div className="flex items-center justify-between mb-4">
              <div className="text-5xl font-bold text-gray-900 dark:text-gray-100">{caseMode === 'upper' ? letterData.uppercase : letterData.lowercase}</div>
              <div className="text-5xl font-bold text-gray-500 dark:text-gray-400">{caseMode === 'upper' ? letterData.uppercase : letterData.lowercase}</div>
            </div>
            <div className="text-center mb-4">
              <div className="text-2xl mb-1 text-gray-900 dark:text-gray-100">
                {caseMode === 'upper' 
                  ? (letterData.word ? `${value} for ${letterData.word}` : `Letter ${value}`) 
                  : (letterData.word ? `${value.toLowerCase()} for ${letterData.word.toLowerCase()}` : `letter ${value.toLowerCase()}`)}
              </div>
              <div className="text-gray-600 dark:text-gray-300">
                {caseMode === 'upper' ? letterData.description : letterData.description?.toLowerCase()}
              </div>
            </div>
          </>
        ) : type === 'number' && numberData ? (
          <>
            <div className="flex items-center justify-center mb-4">
              <div className="text-7xl font-bold text-gray-900 dark:text-gray-100">{numberData.number}</div>
            </div>
            <div className="text-center mb-4">
              <div className="text-2xl mb-1 text-gray-900 dark:text-gray-100 font-semibold">{numberData.description}</div>
              <div className="text-gray-700 dark:text-gray-200 text-lg">{numberData.word}</div>
            </div>
          </>
        ) : null}
        <label className="flex items-center gap-2 mb-4 select-none">
          <input
            type="checkbox"
            className="h-4 w-4"
            checked={checked}
            onChange={(e) => setChecked(e.target.checked)}
            aria-label={ariaLabel}
          />
          <span className="text-base text-gray-900 dark:text-gray-100">{label}</span>
        </label>
        <div className="flex justify-end">
          <button onClick={() => onClose(checked)} className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm">Close</button>
        </div>
      </div>
    </div>
  )
}

