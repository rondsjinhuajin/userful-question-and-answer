'use client'

import { useRouter } from 'next/navigation'
import { AssessmentList } from '@question-answer/component'

export default function AssessmentListPage() {
  const router = useRouter()

  return (
    <AssessmentList
      onOpenExam={(id) => router.push(`/exam/${id}`)}
      onOpenResult={(id) => router.push(`/result/${id}`)}
    />
  )
}

