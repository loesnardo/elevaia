import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Brain, Send, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ChatMessage } from '@/components/ChatMessage';
interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}
interface ChatSimulatorProps {
  onBack: () => void;
}
export const ChatSimulator = ({
  onBack
}: ChatSimulatorProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId] = useState(() => crypto.randomUUID());
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  useEffect(() => {
    // Enviar primeira mensagem automaticamente
    sendInitialMessage();
  }, []);
  const sendInitialMessage = async () => {
    const initialMessage = "Oi, quem é você??";
    const userMessage: Message = {
      id: crypto.randomUUID(),
      content: initialMessage,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages([userMessage]);
    setIsLoading(true);
    try {
      const response = await fetch('https://n8n.istiweb.duckdns.org/webhook/a889d2ae-2159-402f-b326-5f61e90f602e/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          chatInput: initialMessage,
          sessionId: sessionId
        })
      });
      if (!response.ok) {
        throw new Error('Erro na requisição');
      }
      const data = await response.json();
      const aiMessage: Message = {
        id: crypto.randomUUID(),
        content: data.output || data.response || 'Desculpe, não consegui processar sua mensagem.',
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        content: 'Desculpe, ocorreu um erro ao processar sua mensagem. Tente novamente.',
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;
    const userMessage: Message = {
      id: crypto.randomUUID(),
      content: input,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    try {
      const response = await fetch('https://n8n.istiweb.duckdns.org/webhook/a889d2ae-2159-402f-b326-5f61e90f602e/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          chatInput: input,
          sessionId: sessionId
        })
      });
      if (!response.ok) {
        throw new Error('Erro na requisição');
      }
      const data = await response.json();
      const aiMessage: Message = {
        id: crypto.randomUUID(),
        content: data.output || data.response || 'Desculpe, não consegui processar sua mensagem.',
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        content: 'Desculpe, ocorreu um erro ao processar sua mensagem. Tente novamente.',
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };
  return (
    <div className="h-full flex flex-col">
      {/* Chat Header - Fixed */}
      <div className="flex-shrink-0 bg-card border-b border-border p-4">
        <div className="flex items-center gap-2">
          <Brain className="w-6 h-6 text-secondary" />
          <h1 className="text-xl font-semibold">Chat com Professor IA</h1>
          <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-2 h-2 bg-secondary rounded-full animate-pulse"></div>
            Online
          </div>
        </div>
      </div>
      
      {/* Messages Area - Scrollable */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto">
          {messages.map(message => (
            <ChatMessage 
              key={message.id} 
              content={message.content} 
              variant={message.sender} 
              timestamp={message.timestamp} 
            />
          ))}
          
          {isLoading && (
            <div className="flex gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 px-4 py-3 rounded-xl rounded-tl-none">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-secondary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{
                    animationDelay: '0.1s'
                  }}></div>
                  <div className="w-2 h-2 bg-secondary rounded-full animate-bounce" style={{
                    animationDelay: '0.2s'
                  }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area - Fixed at bottom */}
      <div className="flex-shrink-0 bg-card border-t border-border p-4">
        <div className="max-w-4xl mx-auto flex gap-2">
          <Input 
            value={input} 
            onChange={e => setInput(e.target.value)} 
            onKeyPress={handleKeyPress} 
            placeholder="Digite sua mensagem..." 
            disabled={isLoading} 
            className="flex-1 focus:border-secondary focus:ring-secondary" 
          />
          <Button 
            onClick={sendMessage} 
            disabled={!input.trim() || isLoading} 
            className="bg-secondary hover:bg-secondary/90 text-white rounded-full w-10 h-10 p-0 transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};