import ExamPage from '@/components/ExamPage'

interface PageProps {
  params: {
    id: string
  }
}

// 静态导出需要预生成动态路由
export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }, { id: '4' }, { id: '5' }]
}

export const dynamic = 'force-static'
export const dynamicParams = false

export default function Page({ params }: PageProps) {
  return <ExamPage assessmentId={params.id} />
}

