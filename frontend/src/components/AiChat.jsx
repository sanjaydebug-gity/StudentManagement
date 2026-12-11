import { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { askAi } from '../services/StudentApi'

const AiChat = () => {
  const [question, setQuestion] = useState('')
  const [reply, setReply] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSend = async (e) => {
    e.preventDefault()
    if (!question.trim()) return
    setLoading(true)
    setError('')
    try {
      const data = await askAi(question)
      setReply(data.ans || '')
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to get AI response')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex-1 p-6">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">AI Assistant</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <form onSubmit={handleSend} className="flex gap-2">
            <Input
              type="text"
              placeholder="Ask anything"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <Button type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send'}
            </Button>
          </form>
          {error && (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          )}
          {reply && (
            <div className="rounded-lg border p-3 text-sm whitespace-pre-wrap">{reply}</div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default AiChat
