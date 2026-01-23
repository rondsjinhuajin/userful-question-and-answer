'use client'

import { useRouter } from 'next/navigation'
import { AssessmentExam } from '@question-answer/component'

export default function ExamPage({ assessmentId }: { assessmentId: string }) {
  const router = useRouter()

  return (
    <AssessmentExam
      assessmentId={assessmentId}
      onGoResult={(id) => router.push(`/result/${id}`)}
      onGoAnswerSheet={(id, currentIndex) => router.push(`/answer-sheet/${id}?currentIndex=${currentIndex}`)}
    />
  )
}

