import { createServerComponentClient } from '@supabase/auth-helpers-nextjs'
import { cookies } from 'next/headers'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Database } from '@/lib/types'

export default async function ItemDetail({
  params: { id }
}: {
  params: { id: string }
}) {
  const supabase = createServerComponentClient<Database>({ cookies })
  
  const { data: item } = await supabase
    .from('items')
    .select('*, auth.users(email)')
    .eq('id', id)
    .single()

  if (!item) {
    notFound()
  }

  const { data: { session } } = await supabase.auth.getSession()

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {item.image_url && (
            <div className="relative w-full h-96">
              <Image
                src={item.image_url}
                alt={item.title}
                fill
                className="object-cover"
              />
            </div>
          )}
          
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold">{item.title}</h1>
              <span className="inline-block px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-800">
                {item.type === 'sell' ? '판매' : '구매'}
              </span>
            </div>

            <p className="text-2xl font-bold text-gray-900 mb-4">
              {item.price.toLocaleString()}원
            </p>

            {item.description && (
              <p className="text-gray-700 whitespace-pre-wrap mb-6">
                {item.description}
              </p>
            )}

            <div className="flex items-center justify-between text-sm text-gray-500">
              <span>작성자: {(item.users as any).email}</span>
              <span>{new Date(item.created_at).toLocaleString()}</span>
            </div>

            {session && session.user.id !== item.user_id && (
              <div className="mt-8">
                <h2 className="text-xl font-semibold mb-4">메시지 보내기</h2>
                <form className="space-y-4">
                  <textarea
                    className="w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                    rows={4}
                    placeholder="메시지를 입력하세요..."
                  />
                  <button
                    type="submit"
                    className="w-full bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
                  >
                    보내기
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}