import { ReactNode, useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useListSessions, useCreateSession, useDeleteSession, useUpdateSession, getListSessionsQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, MessageSquare, Files, Trash2, Database, Edit2, Check, X, TerminalSquare, Palette, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { toast } from "@/hooks/use-toast";

export function Layout({ children }: { children: ReactNode }) {
  const [location, setLocation] = useLocation();
  const queryClient = useQueryClient();
  
  const { data: sessions, isLoading: sessionsLoading } = useListSessions();
  
  const createSession = useCreateSession();
  const deleteSession = useDeleteSession();
  const updateSession = useUpdateSession();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");

  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("rag-hub-dark") === "true";
  });

  const toggleDarkMode = () => {
    setIsDark(!isDark);
  };

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("rag-hub-dark", "true");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("rag-hub-dark", "false");
    }
  }, [isDark]);

  const [theme, setTheme] = useState<"apple" | "claude" | "nothing">(() => {
    const saved = localStorage.getItem("rag-hub-theme");
    return (saved as any) || "apple";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("theme-apple", "theme-claude", "theme-nothing");
    root.classList.add(`theme-${theme}`);
    localStorage.setItem("rag-hub-theme", theme);
  }, [theme]);

  const handleCreateSession = () => {
    createSession.mutate(
      { data: { title: "New Session" } },
      {
        onSuccess: (session) => {
          queryClient.invalidateQueries({ queryKey: getListSessionsQueryKey() });
          setLocation(`/?session=${session.id}`);
        },
        onError: () => {
          toast({ title: "Failed to create session", variant: "destructive" });
        }
      }
    );
  };

  const handleDeleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    deleteSession.mutate(
      { sessionId: id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListSessionsQueryKey() });
          if (location.includes(id)) {
            setLocation("/");
          }
        },
        onError: () => {
          toast({ title: "Failed to delete session", variant: "destructive" });
        }
      }
    );
  };

  const startEditing = (id: string, currentTitle: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setEditingId(id);
    setEditTitle(currentTitle);
  };

  const cancelEditing = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setEditingId(null);
  };

  const handleUpdateSession = (id: string, e: React.MouseEvent | React.FormEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (!editTitle.trim()) {
      setEditingId(null);
      return;
    }
    
    updateSession.mutate(
      { sessionId: id, data: { title: editTitle.trim() } },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListSessionsQueryKey() });
          setEditingId(null);
        },
        onError: () => {
          toast({ title: "Failed to update session", variant: "destructive" });
        }
      }
    );
  };

  const urlParams = new URLSearchParams(window.location.search);
  const currentSessionId = urlParams.get("session");

  return (
    <div className="flex h-screen bg-[#f7f9fc] overflow-hidden">
      <div className="w-[18rem] border-r border-slate-200 bg-white flex flex-col shadow-sm">
        <div className="p-4 border-b border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold leading-tight text-slate-950">RAG Hub</div>
                <div className="text-xs text-slate-500">Local agent knowledge</div>
              </div>
            </div>
          </div>
          
          <Button 
            className="w-full justify-start gap-2 shadow-sm" 
            onClick={handleCreateSession}
            disabled={createSession.isPending}
          >
            <Plus className="w-4 h-4" />
            New Session
          </Button>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-3 space-y-1">
            <div className="px-2 py-1 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
              Recent Sessions
            </div>
            
            {sessionsLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="px-2 py-2">
                  <Skeleton className="h-6 w-full" />
                </div>
              ))
            ) : sessions?.length === 0 ? (
              <div className="rounded-lg border border-dashed px-3 py-6 text-center text-sm text-slate-500">
                No sessions yet
              </div>
            ) : (
              sessions?.map(session => (
                <div key={session.id} className="relative group">
                  {editingId === session.id ? (
                    <form 
                      onSubmit={(e) => handleUpdateSession(session.id, e)}
                      className="flex items-center gap-1 px-2 py-1"
                    >
                      <Input
                        autoFocus
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="h-8 text-sm px-2 py-1 bg-white"
                      />
                      <Button size="icon" variant="ghost" type="submit" className="h-8 w-8 shrink-0 text-green-600 hover:text-green-700 hover:bg-green-50">
                        <Check className="h-4 w-4" />
                      </Button>
                      <Button size="icon" variant="ghost" type="button" onClick={cancelEditing} className="h-8 w-8 shrink-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10">
                        <X className="h-4 w-4" />
                      </Button>
                    </form>
                  ) : (
                    <Link href={`/?session=${session.id}`}>
                      <div className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer text-sm transition-colors ${currentSessionId === session.id ? 'bg-primary text-primary-foreground font-medium shadow-sm' : 'hover:bg-slate-100 text-slate-700'}`}>
                        <div className="flex items-center gap-2 overflow-hidden flex-1">
                          <MessageSquare className="w-4 h-4 shrink-0 opacity-70" />
                          <span className="truncate">{session.title || 'Untitled Session'}</span>
                        </div>
                        <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <button 
                            onClick={(e) => startEditing(session.id, session.title || 'Untitled Session', e)}
                            className={`p-1 transition-colors ${currentSessionId === session.id ? 'text-primary-foreground/75 hover:text-white' : 'text-muted-foreground hover:text-primary'}`}
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button 
                            onClick={(e) => handleDeleteSession(session.id, e)}
                            className={`p-1 transition-colors ${currentSessionId === session.id ? 'text-primary-foreground/75 hover:text-white' : 'text-muted-foreground hover:text-destructive'}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </Link>
                  )}
                </div>
              ))
            )}
          </div>
        </ScrollArea>

        <div className="space-y-3 border-t border-slate-200 p-4 bg-slate-50/50 backdrop-blur supports-[backdrop-filter]:bg-slate-50/20">
          <Link href="/documents">
            <Button variant={location === "/documents" ? "secondary" : "ghost"} className="w-full justify-start gap-2 btn-push-3d rounded-xl">
              <Files className="w-4 h-4 text-primary" />
              Document Library
            </Button>
          </Link>

          {/* Premium Theme Switcher Panel */}
          <div className="rounded-xl border border-slate-200 p-3 bg-white dark:bg-slate-900 shadow-sm space-y-3 card-3d">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <Palette className="w-3.5 h-3.5 text-primary" />
                Active Theme
              </span>
              <button
                onClick={toggleDarkMode}
                className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors text-slate-500 hover:text-primary"
                title="Toggle Dark Mode"
              >
                {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg text-xs">
              <button
                onClick={() => setTheme("apple")}
                className={`py-1.5 rounded-md font-medium transition-all ${theme === "apple" ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs" : "text-slate-500 hover:text-slate-900 dark:hover:text-white"}`}
              >
                Apple
              </button>
              <button
                onClick={() => setTheme("claude")}
                className={`py-1.5 rounded-md font-medium transition-all ${theme === "claude" ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs" : "text-slate-500 hover:text-slate-900 dark:hover:text-white"}`}
              >
                Claude
              </button>
              <button
                onClick={() => setTheme("nothing")}
                className={`py-1.5 rounded-md font-medium transition-all ${theme === "nothing" ? "bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs" : "text-slate-500 hover:text-slate-900 dark:hover:text-white"}`}
              >
                Nothing
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 dark:bg-slate-900 p-3 text-xs text-slate-600 dark:text-slate-400">
            <div className="mb-1 flex items-center gap-2 font-medium text-slate-800 dark:text-slate-200">
              <TerminalSquare className="h-3.5 w-3.5 text-primary" />
              Agent Core Ready
            </div>
            CLI and MCP active on workspace root.
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col min-w-0 bg-background relative">
        {children}
      </div>
    </div>
  );
}
