'use client'

import { useRouter } from 'next/navigation'
import { AssessmentResult } from '@question-answer/component'

export default function ResultPage({ assessmentId }: { assessmentId: string }) {
  const router = useRouter()

  return (
    <AssessmentResult
      assessmentId={assessmentId}
      onBackToList={() => router.push('/')}
    />
  )
}

