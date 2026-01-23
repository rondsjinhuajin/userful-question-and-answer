import ResultPage from '@/components/ResultPage'

interface PageProps {
  params: {
    id: string
  }
}

export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }, { id: '5' }]
}

export const dynamic = 'force-static'
export const dynamicParams = false

export default function Page({ params }: PageProps) {
  return <ResultPage assessmentId={params.id} />
}

