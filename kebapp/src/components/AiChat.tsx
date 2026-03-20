import { Bot } from 'lucide-react'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { Input } from '#/components/ui/input'
import { Card, CardHeader, CardContent } from '#/components/ui/card'

const chatMessages = [
  {
    role: 'ai' as const,
    text: '// SYSTEM: Welcome to KebapHQ assistant. I can help you with order history, recommendations, and tracking.',
    time: '14:32',
  },
  { role: 'user' as const, text: 'What was my last order?', time: '14:33' },
  {
    role: 'ai' as const,
    text: 'Your last order was [ADANA_KEBAB x2] with extra garlic sauce, placed on 2026-03-17. Status: [DELIVERED]',
    time: '14:33',
  },
]

export function AiChat() {
  return (
    <Card className="rounded-none shadow-none gap-0 py-0">
      <CardHeader className="border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot size={16} style={{ color: 'var(--primary)' }} />
            <span
              className="text-xs font-bold tracking-widest"
              style={{ color: 'var(--foreground)', fontSize: '11px', letterSpacing: '0.5px' }}
            >
              AI_CHAT // ASSISTANT
            </span>
          </div>
          <Badge variant="secondary" className="rounded-none text-[10px] tracking-widest">
            ONLINE
          </Badge>
        </div>
      </CardHeader>

      {/* Messages */}
      <CardContent className="flex flex-col gap-4 overflow-y-auto p-6" style={{ height: '320px' }}>
        {chatMessages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'ai' && (
              <div
                className="flex h-7 w-7 flex-shrink-0 items-center justify-center"
                style={{ backgroundColor: 'var(--primary)' }}
              >
                <Bot size={14} style={{ color: '#fff' }} />
              </div>
            )}
            <div
              className="flex max-w-[280px] flex-col gap-1 px-3.5 py-2.5"
              style={{
                backgroundColor: msg.role === 'ai' ? 'var(--secondary)' : 'var(--card)',
                border: '1px solid var(--border)',
              }}
            >
              <span
                className="text-xs font-medium leading-relaxed"
                style={{ color: 'var(--foreground)', fontSize: '12px', lineHeight: '1.5' }}
              >
                {msg.text}
              </span>
              <span className="text-xs" style={{ color: 'var(--muted-foreground)', fontSize: '9px' }}>
                {msg.time}
              </span>
            </div>
          </div>
        ))}
      </CardContent>

      {/* Input */}
      <div
        className="flex items-center gap-2 px-6 py-3"
        style={{ borderTop: '1px solid var(--border)' }}
      >
        <Input
          className="h-9 rounded-none border-border bg-background text-[11px] placeholder:text-muted-foreground"
          placeholder="Ask about orders, menu, or recommendations..."
        />
        <Button className="h-9 rounded-none px-4 text-[11px] tracking-widest">SEND</Button>
      </div>
    </Card>
  )
}
