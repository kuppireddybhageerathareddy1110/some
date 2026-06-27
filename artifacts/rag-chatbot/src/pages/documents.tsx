import { useState, useRef } from "react";
import { 
  useListDocuments, 
  useDeleteDocument,
  getListDocumentsQueryKey,
  useGetStats
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { 
  UploadCloud, 
  FileText, 
  Trash2, 
  Loader2, 
  AlertTriangle,
  CheckCircle2,
  File,
  Database,
  Layers3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

export default function Documents() {
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const { data: documents, isLoading } = useListDocuments();
  const { data: stats } = useGetStats();
  const deleteDocument = useDeleteDocument();

  const handleUpload = async (file: File) => {
    if (!file) return;
    
    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch('/api/documents', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Upload failed');
      }

      queryClient.invalidateQueries({ queryKey: getListDocumentsQueryKey() });
      toast({ title: "Document uploaded successfully" });
    } catch (error) {
      toast({ title: "Failed to upload document", variant: "destructive" });
    } finally {
      setIsUploading(false);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleUpload(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleUpload(file);
  };

  const handleDelete = (id: string) => {
    deleteDocument.mutate(
      { documentId: id },
      {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListDocumentsQueryKey() });
          toast({ title: "Document deleted" });
        },
        onError: () => {
          toast({ title: "Failed to delete document", variant: "destructive" });
        }
      }
    );
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#f7f9fc] dark:bg-slate-950 p-6 lg:p-8 matrix-bg">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between z-10 relative">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white serif-heading">Document Library</h1>
            <p className="text-muted-foreground mt-1 text-xs md:text-sm">Upload knowledge for the AI to retrieve, cite, and use through CLI or MCP tools.</p>
          </div>
          
          {stats && (
            <div className="grid grid-cols-2 gap-3 text-sm sm:flex">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 shadow-xs card-3d glass-panel">
                <span className="flex items-center gap-2 text-muted-foreground uppercase text-[10px] font-bold tracking-wider">
                  <Database className="h-3.5 w-3.5 text-primary" /> Total Docs
                </span>
                <span className="mt-1 block text-xl font-bold text-slate-950 dark:text-white">{stats.totalDocuments}</span>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 shadow-xs card-3d glass-panel">
                <span className="flex items-center gap-2 text-muted-foreground uppercase text-[10px] font-bold tracking-wider">
                  <Layers3 className="h-3.5 w-3.5 text-primary" /> Ready
                </span>
                <span className="mt-1 block text-xl font-bold text-primary">{stats.documentsReady}</span>
              </div>
            </div>
          )}
        </div>

        <Card 
          className={`border-2 border-dashed p-8 text-center transition-all cursor-pointer bg-white dark:bg-slate-900 shadow-sm card-3d glass-panel border-slate-300 dark:border-slate-700 ${
            isDragging ? 'border-primary bg-primary/5 ring-4 ring-primary/10' : 'hover:border-primary/50'
          }`}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => !isUploading && fileInputRef.current?.click()}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            onChange={onFileChange}
            accept=".pdf,.txt,.md"
          />
          
          {isUploading ? (
            <div className="flex flex-col items-center justify-center space-y-4">
              <Loader2 className="w-10 h-10 animate-spin text-primary" />
              <div className="font-semibold text-lg dark:text-white serif-heading">Uploading document...</div>
              <p className="text-xs text-muted-foreground">Please wait while we process, chunk, and index your file into the vector db.</p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-2 float-3d">
                <UploadCloud className="w-8 h-8" />
              </div>
              <div className="font-bold text-xl text-slate-950 dark:text-white serif-heading">Click or drag file to upload</div>
              <p className="text-xs text-muted-foreground max-w-xs mx-auto">
                Supports PDF, TXT, and Markdown files. Documents will be chunked and embedded automatically.
              </p>
            </div>
          )}
        </Card>

        {/* Document List */}
        <div className="relative z-10">
          <h2 className="text-xl font-semibold mb-4 text-slate-950 dark:text-white serif-heading">Uploaded Files</h2>
          
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3].map(i => <Skeleton key={i} className="h-32 w-full rounded-xl" />)}
            </div>
          ) : documents?.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-xl border border-dashed border-gray-300 dark:border-slate-700 card-3d glass-panel">
              <File className="w-12 h-12 mx-auto text-slate-350 dark:text-slate-600 mb-3 float-3d" />
              <h3 className="text-sm font-semibold text-slate-950 dark:text-white serif-heading">No documents yet</h3>
              <p className="text-xs text-muted-foreground mt-1">Upload your first document above to get started.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {documents?.map(doc => (
                <Card key={doc.id} className="flex flex-col overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs transition card-3d glass-panel">
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-2 overflow-hidden">
                        <FileText className="w-5 h-5 text-primary shrink-0" />
                        <span className="font-semibold text-slate-900 dark:text-slate-100 truncate text-sm" title={doc.filename}>{doc.filename}</span>
                      </div>
                      <Badge variant="outline" className={`ml-2 capitalize shrink-0 text-[10px] ${
                        doc.status === 'ready' ? 'border-green-200 bg-green-50 text-green-700 dark:bg-green-950/20 dark:text-green-400 dark:border-green-800' :
                        doc.status === 'error' ? 'border-red-200 bg-red-50 text-red-700 dark:bg-red-950/20 dark:text-red-400 dark:border-red-800' :
                        'border-yellow-200 bg-yellow-50 text-yellow-700 dark:bg-yellow-950/20 dark:text-yellow-400 dark:border-yellow-800'
                      }`}>
                        {doc.status === 'processing' && <Loader2 className="w-2.5 h-2.5 mr-1 animate-spin inline" />}
                        {doc.status === 'ready' && <CheckCircle2 className="w-2.5 h-2.5 mr-1 inline" />}
                        {doc.status === 'error' && <AlertTriangle className="w-2.5 h-2.5 mr-1 inline" />}
                        {doc.status}
                      </Badge>
                    </div>
                    
                    <div className="text-[11px] text-muted-foreground mt-auto pt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
                      <div>
                        {doc.chunkCount ? `${doc.chunkCount} chunks` : 'Processing chunks...'}
                      </div>
                      <div>
                        {format(new Date(doc.uploadedAt), 'MMM d, yyyy')}
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-slate-50 dark:bg-slate-850 px-5 py-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-destructive hover:text-destructive hover:bg-destructive/10 h-8 px-2 btn-push-3d rounded-lg"
                      onClick={() => handleDelete(doc.id)}
                      disabled={deleteDocument.isPending}
                    >
                      <Trash2 className="w-3.5 h-3.5 mr-1" />
                      Delete
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
