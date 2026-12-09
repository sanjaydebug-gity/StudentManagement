import React, { useState } from 'react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { askAi } from '../services/StudentApi'

const AiChat = () => {
  const [question, setQuestion] = useState('')
  const [reply, setReply] = useState('')

  const handleSend = async (e) => {
    e.preventDefault()
    try {const data = await askAi(question)
         setReply(data.ans || '')
    } catch (error) {console.error('Error fetching AI response:', error)}
  }

  return (
    <div className="flex-1 p-6">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">AI Assistant</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <form onSubmit={handleSend} className="flex gap-2">
            <Input type="text" placeholder="Ask anything" value={question} onChange={(e) => setQuestion(e.target.value)}/>
            <Button type="submit">Send</Button>
          </form>
          {reply && (<div className="rounded-lg border p-3 text-sm whitespace-pre-wrap">{reply}</div>)}
        </CardContent>
      </Card>
    </div>
  ) 
}

export default AiChat
