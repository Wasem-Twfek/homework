interface RequestStateProps { loading: boolean; error: string | null }

export default function RequestState({ loading, error }: RequestStateProps) {
  if (loading) return <div role="status" className="rounded-2xl border border-indigo-100 bg-indigo-50 px-5 py-8 text-center text-indigo-800">Loading goods...</div>
  if (error) return <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 px-5 py-8 text-center text-rose-700">Unable to load products</div>
  return null
}