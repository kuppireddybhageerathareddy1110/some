import { useState, useRef, useEffect } from "react";
import { useLocation } from "wouter";
import { 
  useListMessages, 
  getListMessagesQueryKey, 
  useListSessions,
  useCreateSession,
  getListSessionsQueryKey
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { 
  Send, Loader2, FileText, User, Bot, AlertCircle, 
  Sparkles, Library, Globe, Calculator, Cpu, ArrowRight 
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";

interface ActiveTool {
  name: string;
  arguments?: string;
  result?: string;
  status: "running" | "completed";
}

export default function Chat() {
  const [location, setLocation] = useLocation();
  const urlParams = new URLSearchParams(window.location.search);
  const sessionId = urlParams.get("session");
  const queryClient = useQueryClient();

  const { data: sessions, isLoading: sessionsLoading } = useListSessions();
  const { data: messages, isLoading: messagesLoading } = useListMessages(sessionId || "", {
    query: { enabled: !!sessionId } as any
  });

  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamedContent, setStreamedContent] = useState("");
  const [streamedSources, setStreamedSources] = useState<any[]>([]);
  const [activeTools, setActiveTools] = useState<ActiveTool[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const createSession = useCreateSession();
  const promptSuggestions = [
    "Summarize the key takeaways from my knowledge base.",
    "Evaluate this mathematical formula: 849 * 23 + 1840",
    "Search the web to explain recent open-source RAG developments.",
  ];

  // Auto-select first session if none selected
  useEffect(() => {
    if (!sessionId && sessions && sessions.length > 0 && !sessionsLoading) {
      setLocation(`/?session=${sessions[0].id}`);
    }
  }, [sessionId, sessions, sessionsLoading, setLocation]);

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, streamedContent, activeTools]);

  const handleSend = async () => {
    if (!input.trim() || isStreaming) return;

    let targetSessionId = sessionId;

    // Create session if none exists
    if (!targetSessionId) {
      try {
        const newSession = await createSession.mutateAsync({ 
          data: { title: input.substring(0, 40) } 
        });
        targetSessionId = newSession.id;
        queryClient.invalidateQueries({ queryKey: getListSessionsQueryKey() });
        setLocation(`/?session=${newSession.id}`);
      } catch (err) {
        toast({ title: "Failed to create session", variant: "destructive" });
        return;
      }
    }

    const currentInput = input;
    setInput("");
    setIsStreaming(true);
    setStreamedContent("");
    setStreamedSources([]);
    setActiveTools([]);

    // Optimistically add user message
    const tempUserMessage = {
      id: Date.now().toString(),
      sessionId: targetSessionId,
      role: "user",
      content: currentInput,
      createdAt: new Date().toISOString()
    };
    
    queryClient.setQueryData(getListMessagesQueryKey(targetSessionId!), (old: any) => {
      return [...(old || []), tempUserMessage];
    });

    try {
      const response = await fetch(`/api/sessions/${targetSessionId}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'text/event-stream'
        },
        body: JSON.stringify({ content: currentInput })
      });

      if (!response.ok) throw new Error("Failed to send message");

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) throw new Error("No reader available");

      let done = false;
      let finalContent = "";
      let finalSources = [];

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        
        if (value) {
          const chunk = decoder.decode(value, { stream: !done });
          const lines = chunk.split('\n\n');
          
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              try {
                const data = JSON.parse(line.slice(6));
                
                if (data.done) {
                  finalSources = data.sources || [];
                  setStreamedSources(finalSources);
                } else if (data.content) {
                  finalContent += data.content;
                  setStreamedContent(finalContent);
                } else if (data.tool_start) {
                  setActiveTools(prev => [
                    ...prev,
                    { name: data.tool_start, arguments: data.arguments, status: "running" }
                  ]);
                } else if (data.tool_end) {
                  setActiveTools(prev => prev.map(t => 
                    t.name === data.tool_end && t.status === "running"
                      ? { ...t, result: data.result, status: "completed" }
                      : t
                  ));
                }
              } catch (e) {
                console.error("Error parsing SSE data", e);
              }
            }
          }
        }
      }

      // Refresh messages after stream is complete
      queryClient.invalidateQueries({ queryKey: getListMessagesQueryKey(targetSessionId!) });
    } catch (err) {
      toast({ title: "Error sending message", description: "Failed to connect to the server.", variant: "destructive" });
    } finally {
      setIsStreaming(false);
      setStreamedContent("");
      setStreamedSources([]);
      setActiveTools([]);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!sessionId && sessions?.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center matrix-bg bg-[radial-gradient(circle_at_top_left,_rgba(37,99,235,0.08),_transparent_40%)]">
        <div className="w-16 h-16 bg-white dark:bg-slate-900 border text-primary rounded-2xl flex items-center justify-center mb-6 shadow-md float-3d card-3d">
          <Bot className="w-8 h-8" />
        </div>
        
        <h2 className="text-4xl font-extrabold tracking-tight mb-3 serif-heading">
          Welcome to RAG Hub
        </h2>
        
        <p className="text-muted-foreground max-w-lg mb-8 leading-relaxed text-sm md:text-base">
          An ultra-premium, local AI assistant equipped with 3D aesthetic styling, vector indexing, and custom agentic tools. Start a chat session or upload files in the library to begin.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Button onClick={() => setLocation("/documents")} className="gap-2 shadow-md btn-push-3d rounded-xl px-6 py-5">
            <Library className="w-4 h-4" />
            Go to Library
          </Button>
          <Button
            variant="outline"
            onClick={() => setInput("Show me the active system skills.")}
            className="gap-2 shadow-sm btn-push-3d rounded-xl px-6 py-5"
          >
            <Sparkles className="w-4 h-4 text-primary" />
            Try Skill Prompt
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl w-full text-left mt-4">
          <Card className="p-4 border shadow-xs card-3d glass-panel">
            <div className="flex items-center gap-2 mb-2 font-semibold text-slate-800 dark:text-slate-200">
              <Globe className="w-4 h-4 text-primary" />
              Web Search Skill
            </div>
            <p className="text-xs text-muted-foreground">The agent can call web resources in real time to resolve complex, external topics.</p>
          </Card>
          <Card className="p-4 border shadow-xs card-3d glass-panel">
            <div className="flex items-center gap-2 mb-2 font-semibold text-slate-800 dark:text-slate-200">
              <Calculator className="w-4 h-4 text-primary" />
              Math Engine
            </div>
            <p className="text-xs text-muted-foreground">Built-in formula solver to evaluate expressions and calculations natively.</p>
          </Card>
          <Card className="p-4 border shadow-xs card-3d glass-panel">
            <div className="flex items-center gap-2 mb-2 font-semibold text-slate-800 dark:text-slate-200">
              <Cpu className="w-4 h-4 text-primary" />
              Chroma Index
            </div>
            <p className="text-xs text-muted-foreground">Local high-speed sentence embeddings with metadata storage inside SQLite.</p>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full matrix-bg relative overflow-hidden">
      {/* Header */}
      <div className="border-b bg-white/80 dark:bg-slate-900/80 px-6 py-4 backdrop-blur-md supports-[backdrop-filter]:bg-white/60 z-20">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-950 dark:text-white serif-heading">Agentic Canvas</h1>
            <p className="text-xs text-slate-500">Fully structured retrieval generation with dynamic agent tool execution.</p>
          </div>
          <Button variant="outline" className="gap-2 btn-push-3d rounded-xl shadow-xs" onClick={() => setLocation("/documents")}>
            <Library className="h-4 w-4 text-primary" />
            Library
          </Button>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 overflow-hidden flex flex-col relative z-10">
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-6">
          <div className="mx-auto max-w-5xl space-y-6">
          {messagesLoading && sessionId ? (
            <div className="flex justify-center p-8">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : messages?.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-14 h-14 bg-white dark:bg-slate-900 rounded-2xl shadow-md border flex items-center justify-center mb-4 text-primary float-3d card-3d">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white serif-heading">Ask anything</h3>
              
              <p className="text-xs text-muted-foreground mt-2 max-w-sm">
                Ask a formula calculation, a general question, or query your files. Watch the agent activate skills as it thinks.
              </p>
              
              <div className="mt-8 grid w-full max-w-3xl gap-3 sm:grid-cols-3">
                {promptSuggestions.map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => setInput(prompt)}
                    className="rounded-xl border bg-white dark:bg-slate-900 px-4 py-4 text-left text-xs text-slate-700 dark:text-slate-300 shadow-sm transition-all hover:border-primary/50 hover:text-primary card-3d glass-panel flex flex-col justify-between"
                  >
                    <span>{prompt}</span>
                    <ArrowRight className="w-3.5 h-3.5 mt-4 text-slate-400 self-end" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages?.map((msg) => (
                <div key={msg.id} className={`flex gap-4 ${msg.role === "assistant" ? "" : "flex-row-reverse"}`}>
                  <div className={`w-8.5 h-8.5 shrink-0 rounded-xl flex items-center justify-center shadow-xs border ${
                    msg.role === "assistant" 
                      ? "bg-primary text-primary-foreground border-primary/20" 
                      : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300"
                  }`}>
                    {msg.role === "assistant" ? <Bot className="w-5 h-5 float-3d" /> : <User className="w-5 h-5" />}
                  </div>
                  
                  <div className={`flex flex-col gap-2.5 max-w-[82%] ${msg.role === "assistant" ? "items-start" : "items-end"}`}>
                    <div className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed shadow-sm card-3d ${
                      msg.role === "assistant" 
                        ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 glass-panel" 
                        : "bg-primary text-primary-foreground border border-primary/10"
                    }`}>
                      {msg.role === "assistant" ? (
                        <div className="prose prose-sm dark:prose-invert max-w-none prose-p:my-1 prose-ul:my-1 prose-ol:my-1 prose-li:my-0 prose-headings:my-2 prose-strong:font-bold prose-headings:serif-heading">
                          <ReactMarkdown>{msg.content}</ReactMarkdown>
                        </div>
                      ) : (
                        msg.content
                      )}
                    </div>
                    
                    {msg.role === "assistant" && msg.sources && msg.sources.length > 0 && (
                      <div className="mt-2 space-y-2 w-full">
                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 text-primary animate-pulse" /> Sources
                        </div>
                        <div className="grid gap-3 grid-cols-1 md:grid-cols-2">
                          {msg.sources.map((source, i) => (
                            <Card key={i} className="p-3.5 text-xs bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-xs card-3d glass-panel">
                              <div className="font-semibold flex items-center gap-1.5 mb-1.5 text-primary">
                                <FileText className="w-3.5 h-3.5" />
                                <span className="truncate">{source.documentName}</span>
                                {source.pageNumber && <span className="text-muted-foreground ml-auto text-[10px]">Pg {source.pageNumber}</span>}
                              </div>
                              <p className="text-muted-foreground line-clamp-3 italic text-[11px]">"{source.excerpt}"</p>
                            </Card>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              {/* Dynamic streaming intermediate tools executing rendering */}
              {isStreaming && activeTools.length > 0 && (
                <div className="space-y-3 max-w-[80%] ml-12 mb-4">
                  {activeTools.map((tool, idx) => (
                    <div key={idx} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 p-3.5 shadow-sm flex items-center justify-between card-3d glass-panel animate-in fade-in slide-in-from-bottom-2">
                      <div className="flex items-center gap-3">
                        <div className="w-8.5 h-8.5 rounded-lg bg-primary/10 flex items-center justify-center text-primary float-3d border border-primary/10">
                          {tool.name === "calculate" ? <Calculator className="w-4 h-4" /> :
                           tool.name === "web_search" ? <Globe className="w-4 h-4 animate-spin-slow" /> :
                           <Cpu className="w-4 h-4 animate-pulse" />}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            Using agent skill: <span className="font-mono text-primary text-[11px] bg-primary/5 px-1.5 py-0.5 rounded">{tool.name}</span>
                          </div>
                          {tool.arguments && (
                            <div className="text-[10px] text-slate-400 font-mono truncate max-w-xs mt-0.5">
                              args: {tool.arguments}
                            </div>
                          )}
                        </div>
                      </div>
                      <div>
                        {tool.status === "running" ? (
                          <div className="flex items-center gap-1.5 text-xs text-primary font-bold">
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            Executing...
                          </div>
                        ) : (
                          <div className="text-xs text-green-600 dark:text-green-400 font-bold flex items-center gap-1">
                            Complete
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {isStreaming && streamedContent && (
                <div className="flex gap-4 animate-in fade-in duration-300">
                  <div className="w-8.5 h-8.5 shrink-0 rounded-xl flex items-center justify-center bg-primary text-primary-foreground border border-primary/20 shadow-xs">
                    <Bot className="w-5 h-5 float-3d" />
                  </div>
                  <div className="flex flex-col gap-2 max-w-[82%] items-start">
                    <div className="px-5 py-3.5 rounded-2xl text-sm leading-relaxed bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 shadow-sm min-h-[44px] glass-panel">
                      <div className="prose prose-sm dark:prose-invert max-w-none prose-p:my-1 prose-ul:my-1 prose-ol:my-1 prose-li:my-0 prose-headings:my-2 prose-strong:font-bold prose-headings:serif-heading">
                        <ReactMarkdown>{streamedContent}</ReactMarkdown>
                      </div>
                      <span className="inline-block w-1.5 h-4 ml-1.5 align-middle bg-primary animate-pulse" />
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t bg-white/90 dark:bg-slate-900/90 relative z-10 backdrop-blur-md">
          <div className="relative max-w-4xl mx-auto flex items-end gap-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a question or trigger a math/web skill..."
              className="min-h-[56px] max-h-[160px] resize-none pb-4 pt-4 pr-12 text-sm rounded-xl border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus-visible:ring-primary shadow-xs"
              rows={1}
            />
            <Button 
              size="icon" 
              className="absolute right-2.5 bottom-2.5 h-9 w-9 rounded-lg shadow-sm btn-push-3d"
              onClick={handleSend}
              disabled={!input.trim() || isStreaming}
            >
              {isStreaming ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </Button>
          </div>
          <div className="text-center mt-2.5 text-[10px] text-muted-foreground">
            Fast, secure local context vector lookup and agent tool routing. Always verify critical facts.
          </div>
        </div>
      </div>
    </div>
  );
}
