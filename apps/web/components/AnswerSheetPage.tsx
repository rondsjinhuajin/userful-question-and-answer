'use client'

import { useRouter } from 'next/navigation'
import { AnswerSheet } from '@question-answer/component'

export default function AnswerSheetPage({
  assessmentId,
  currentIndex,
}: {
  assessmentId: string
  currentIndex: number
}) {
  const router = useRouter()

  return (
    <AnswerSheet
      assessmentId={assessmentId}
      currentIndex={currentIndex}
      onBack={() => router.back()}
      onGoExam={(id) => router.push(`/exam/${id}`)}
    />
  )
}

