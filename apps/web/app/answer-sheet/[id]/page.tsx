import AnswerSheetPage from '@/components/AnswerSheetPage'

interface PageProps {
  params: {
    id: string
  }
  searchParams: {
    currentIndex?: string
  }
}

export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }, { id: '5' }]
}

export const dynamic = 'force-static'
export const dynamicParams = false

export default function Page({ params, searchParams }: PageProps) {
  const currentIndex = Math.max(0, parseInt(searchParams.currentIndex || '0', 10) || 0)
  return <AnswerSheetPage assessmentId={params.id} currentIndex={currentIndex} />
}

