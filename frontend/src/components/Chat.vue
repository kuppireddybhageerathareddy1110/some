<template>
  <main class="app-shell">
    <aside class="side-rail" aria-label="Workspace navigation">
      <div class="brand-mark" title="Agentic RAG">R</div>
      <button
        v-for="item in navigation"
        :key="item.label"
        class="rail-button"
        :class="{ active: item.active }"
        :title="item.label"
        type="button"
      >
        <span>{{ item.icon }}</span>
      </button>
    </aside>

    <section class="workspace">
      <header class="topbar">
        <div>
          <p class="section-label">Agentic RAG System</p>
          <h1>Knowledge workspace</h1>
        </div>

        <div class="status-stack">
          <span class="status-pill" :class="healthClass">
            <span class="status-dot"></span>
            {{ healthLabel }}
          </span>
          <button class="ghost-button" type="button" @click="checkHealth" :disabled="health === 'checking'">
            {{ health === 'checking' ? 'Checking...' : 'Refresh' }}
          </button>
        </div>
      </header>

      <section class="insight-grid" aria-label="System summary">
        <article v-for="metric in metrics" :key="metric.label" class="metric-card">
          <span>{{ metric.label }}</span>
          <strong>{{ metric.value }}</strong>
          <small>{{ metric.detail }}</small>
        </article>
      </section>

      <section class="content-grid">
        <section class="chat-panel" aria-label="Question answering workspace">
          <div class="panel-heading">
            <div>
              <p class="section-label">Ask with retrieval</p>
              <h2>Chat grounded in your indexed PDFs</h2>
            </div>
            <div class="mode-switch" aria-label="Agent mode">
              <button
                v-for="mode in modes"
                :key="mode"
                :class="{ selected: selectedMode === mode }"
                type="button"
                @click="selectedMode = mode"
              >
                {{ mode }}
              </button>
            </div>
          </div>

          <div class="suggestion-row" aria-label="Suggested prompts">
            <button
              v-for="prompt in suggestions"
              :key="prompt"
              type="button"
              @click="useSuggestion(prompt)"
              class="suggestion-btn"
            >
              {{ prompt }}
            </button>
          </div>

          <div v-if="error" class="error-banner">
            <span class="error-icon">!</span>
            <div>
              <strong>Error</strong>
              <p>{{ error }}</p>
            </div>
            <button class="close-error" @click="error = null">x</button>
          </div>

          <div ref="messageList" class="messages" aria-live="polite">
            <article
              v-for="message in messages"
              :key="message.id"
              class="message"
              :class="message.role"
            >
              <div class="avatar">{{ message.role === 'user' ? 'U' : 'AI' }}</div>
              <div class="message-body">
                <div class="message-meta">
                  <strong>{{ message.role === 'user' ? 'You' : 'Assistant' }}</strong>
                  <span>{{ message.time }}</span>
                </div>
                <p class="message-text">{{ message.text }}</p>
                <div v-if="message.sources?.length" class="source-row">
                  <span v-for="source in message.sources" :key="source">{{ source }}</span>
                </div>
              </div>
            </article>
          </div>

          <form class="composer" @submit.prevent="askQuestion">
            <textarea
              v-model="question"
              rows="3"
              placeholder="Ask a precise question about your indexed documents..."
              :disabled="isAsking"
              @keydown.enter.exact.prevent="askQuestion"
            ></textarea>
            <div class="composer-actions">
              <span class="char-count">{{ question.length }}/800</span>
              <button class="secondary-button" type="button" @click="clearChat">Clear</button>
              <button class="primary-button" type="submit" :disabled="isAsking || !question.trim()">
                {{ isAsking ? "Reasoning..." : "Ask" }}
              </button>
            </div>
          </form>
        </section>

        <aside class="knowledge-panel" aria-label="Knowledge controls">
          <section class="upload-card">
            <div class="panel-heading compact">
              <div>
                <p class="section-label">Documents</p>
                <h2>Index a PDF</h2>
              </div>
              <span class="count-chip">{{ documents.length }}</span>
            </div>

            <label
              class="dropzone"
              :class="{ uploading: isUploading }"
              @dragover.prevent
              @drop.prevent="handleDrop"
            >
              <input 
                type="file" 
                accept="application/pdf" 
                @change="handleFileInput"
                :disabled="isUploading"
              />
              <span class="upload-icon">{{ isUploading ? '...' : '+' }}</span>
              <strong>{{ isUploading ? "Indexing document..." : "Drop PDF or browse" }}</strong>
              <small>Max size: 50MB. Files are indexed for retrieval.</small>
            </label>

            <div v-if="uploadError" class="upload-error">
              {{ uploadError }}
            </div>

            <div class="document-list">
              <article v-for="doc in documents" :key="doc.id" class="document-row" :class="doc.status.toLowerCase()">
                <div>
                  <strong>{{ doc.name }}</strong>
                  <span>{{ doc.size }} - {{ doc.status }}</span>
                </div>
                <span class="doc-state" :class="doc.status.toLowerCase()">{{ doc.progress }}%</span>
              </article>
            </div>
          </section>

          <section class="settings-card">
            <div class="panel-heading compact">
              <div>
                <p class="section-label">Retrieval</p>
                <h2>Controls</h2>
              </div>
            </div>

            <label class="range-control">
              <span>Top K results <strong>{{ settings.topK }}</strong></span>
              <input v-model.number="settings.topK" min="2" max="10" type="range" />
            </label>
            <label class="range-control">
              <span>Creativity <strong>{{ settings.creativity }}%</strong></span>
              <input v-model.number="settings.creativity" min="0" max="80" type="range" />
            </label>
            <label class="toggle-row">
              <input v-model="settings.showSources" type="checkbox" />
              Show citations with answers
            </label>
          </section>

          <section class="activity-card">
            <div class="panel-heading compact">
              <div>
                <p class="section-label">Activity</p>
                <h2>Recent events</h2>
              </div>
            </div>
            <ol class="timeline">
              <li v-for="event in activity" :key="event.id">
                <span></span>
                <div>
                  <strong>{{ event.title }}</strong>
                  <small>{{ event.detail }}</small>
                </div>
              </li>
            </ol>
          </section>
        </aside>
      </section>
    </section>
  </main>
</template>

<script>
const API_BASE = import.meta.env.VITE_API_BASE || "/api";
const REQUEST_TIMEOUT = 30000; // 30 seconds

export default {
  data() {
    return {
      question: "",
      isAsking: false,
      isUploading: false,
      health: "checking",
      selectedMode: "Balanced",
      error: null,
      uploadError: null,
      settings: {
        topK: 5,
        creativity: 20,
        showSources: true
      },
      navigation: [
        { label: "Chat", icon: "C", active: true },
        { label: "Files", icon: "F", active: false },
        { label: "Agents", icon: "A", active: false },
        { label: "Reports", icon: "R", active: false }
      ],
      modes: ["Fast", "Balanced", "Deep"],
      suggestions: [
        "Summarize the indexed PDF",
        "Find installation steps",
        "List risks and assumptions",
        "Compare key sections"
      ],
      documents: [
        {
          id: 0,
          name: "Indexed knowledge base",
          size: "FAISS store ready",
          status: "Available",
          progress: 100
        }
      ],
      messages: [
        {
          id: 1,
          role: "assistant",
          text:
            "Upload a PDF or ask a question about your indexed documents. I'll provide answers grounded in the source material.",
          time: "Ready",
          sources: []
        }
      ],
      activity: [
        {
          id: 1,
          title: "Workspace loaded",
          detail: "Frontend ready. Checking backend connection..."
        }
      ]
    };
  },

  computed: {
    healthLabel() {
      if (this.health === "online") return "Backend online";
      if (this.health === "offline") return "Backend offline";
      return "Checking...";
    },

    healthClass() {
      return {
        online: this.health === "online",
        offline: this.health === "offline"
      };
    },

    metrics() {
      return [
        {
          label: "Indexed docs",
          value: Math.max(0, this.documents.length - 1),
          detail: "PDF knowledge sources"
        },
        {
          label: "Messages",
          value: this.messages.length - 1,
          detail: "Current session"
        },
        {
          label: "Retrieval depth",
          value: this.settings.topK,
          detail: "Top chunks requested"
        },
        {
          label: "Agent mode",
          value: this.selectedMode,
          detail: "Reasoning profile"
        }
      ];
    }
  },

  mounted() {
    this.checkHealth();
    setInterval(() => {
      if (this.health === "offline") {
        this.checkHealth();
      }
    }, 5000);
  },

  methods: {
    addActivity(title, detail) {
      this.activity.unshift({
        id: Date.now() + Math.random(),
        title,
        detail
      });
      this.activity = this.activity.slice(0, 5);
    },

    timestamp() {
      return new Intl.DateTimeFormat(undefined, {
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date());
    },

    async checkHealth() {
      this.health = "checking";
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

        const response = await fetch(`${API_BASE}/`, {
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (!response.ok) throw new Error("Backend returned error");
        
        const data = await response.json();
        this.health = data.llm_configured ? "online" : "offline";
        
        if (this.health === "online") {
          this.addActivity("Backend online", "Django API is ready");
        } else {
          this.error = "Backend is online but LLM is not configured. Set GROQ_API_KEY.";
        }
      } catch (error) {
        this.health = "offline";
        this.error = `Cannot connect to backend. Make sure Django is running on http://127.0.0.1:8000`;
      }
    },

    useSuggestion(prompt) {
      this.question = prompt;
    },

    async askQuestion() {
      const userQuestion = this.question.trim();
      if (!userQuestion || this.isAsking) return;

      this.error = null;

      this.messages.push({
        id: Date.now(),
        role: "user",
        text: userQuestion,
        time: this.timestamp()
      });
      this.question = "";
      this.isAsking = true;
      this.scrollMessages();

      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

        const response = await fetch(`${API_BASE}/ask/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            question: userQuestion,
            mode: this.selectedMode,
            top_k: this.settings.topK
          }),
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        const data = await response.json();
        
        if (!response.ok) {
          throw new Error(data.error || "Failed to process question");
        }

        this.messages.push({
          id: Date.now() + 1,
          role: "assistant",
          text: data.answer || "No answer generated",
          time: this.timestamp(),
          sources: this.settings.showSources ? (data.sources || []) : []
        });
        
        this.addActivity("Question answered", `${this.selectedMode} mode, ${this.settings.topK} sources`);
      } catch (error) {
        let errorMessage = "Failed to process question";
        
        if (error.name === "AbortError") {
          errorMessage = "Request timed out. Please try again.";
        } else if (error instanceof TypeError) {
          errorMessage = "Cannot connect to backend. Is the server running?";
        } else {
          errorMessage = error.message;
        }

        this.error = errorMessage;
        this.messages.push({
          id: Date.now() + 1,
          role: "assistant",
          text: `Error: ${errorMessage}`,
          time: this.timestamp(),
          sources: []
        });
        this.addActivity("Answer failed", errorMessage);
      } finally {
        this.isAsking = false;
        this.scrollMessages();
      }
    },

    handleFileInput(event) {
      const [file] = event.target.files;
      if (file) this.uploadFile(file);
      event.target.value = "";
    },

    handleDrop(event) {
      const [file] = event.dataTransfer.files;
      if (file) this.uploadFile(file);
    },

    async uploadFile(file) {
      this.uploadError = null;

      if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith('.pdf')) {
        this.uploadError = "Only PDF files can be indexed";
        this.addActivity("Upload skipped", "Invalid file type");
        return;
      }

      if (file.size > 50 * 1024 * 1024) {
        this.uploadError = "File exceeds 50MB limit";
        this.addActivity("Upload skipped", "File too large");
        return;
      }

      const doc = {
        id: Date.now(),
        name: file.name,
        size: this.formatFileSize(file.size),
        status: "Uploading",
        progress: 15
      };
      this.documents.unshift(doc);
      this.isUploading = true;

      try {
        const formData = new FormData();
        formData.append("file", file);

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 60000); // 60s for upload

        const response = await fetch(`${API_BASE}/upload/`, {
          method: "POST",
          body: formData,
          signal: controller.signal
        });

        clearTimeout(timeoutId);

        const data = await response.json();
        
        if (!response.ok) {
          const errorMsg = data.error || data.details?.file?.[0] || "Upload failed";
          throw new Error(errorMsg);
        }

        doc.status = "Indexed";
        doc.progress = 100;
        this.addActivity("PDF indexed", `${file.name} (${data.pages} pages)`);
      } catch (error) {
        let errorMsg = "Upload failed";
        
        if (error.name === "AbortError") {
          errorMsg = "Upload timed out";
        } else {
          errorMsg = error.message;
        }

        this.uploadError = errorMsg;
        doc.status = "Failed";
        doc.progress = 0;
        this.addActivity("Indexing failed", errorMsg);
      } finally {
        this.isUploading = false;
      }
    },

    formatFileSize(bytes) {
      if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
      return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    },

    clearChat() {
      this.messages = [
        {
          id: Date.now(),
          role: "assistant",
          text: "Chat cleared. Ask a new question when ready.",
          time: this.timestamp(),
          sources: []
        }
      ];
      this.error = null;
      this.addActivity("Chat cleared", "Conversation reset");
    },

    scrollMessages() {
      this.$nextTick(() => {
        const list = this.$refs.messageList;
        if (list) list.scrollTop = list.scrollHeight;
      });
    }
  }
};
</script>

<style scoped>
:root {
  color: #172033;
  background: #f5f7fb;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
}

* {
  box-sizing: border-box;
}

body {
  min-width: 320px;
  margin: 0;
  background:
    linear-gradient(120deg, rgba(31, 123, 117, 0.08), transparent 32%),
    linear-gradient(240deg, rgba(75, 92, 180, 0.1), transparent 34%),
    #f5f7fb;
}

button,
input,
textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.app-shell {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr);
  min-height: 100vh;
}

.side-rail {
  position: sticky;
  top: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  height: 100vh;
  padding: 22px 14px;
  background: #111827;
  color: #f8fafc;
  overflow-y: auto;
}

.brand-mark,
.rail-button {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 8px;
  flex-shrink: 0;
}

.brand-mark {
  margin-bottom: 12px;
  background: linear-gradient(135deg, #18a999, #6474dd);
  font-weight: 800;
  font-size: 1.2rem;
}

.rail-button {
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.05);
  color: #cbd5e1;
  transition: background 160ms ease, color 160ms ease, transform 160ms ease;
}

.rail-button:hover,
.rail-button.active {
  background: #f8fafc;
  color: #111827;
  transform: translateY(-1px);
}

.workspace {
  width: 100%;
  max-width: 1520px;
  padding: 28px;
  margin: 0 auto;
  overflow-y: auto;
}

.topbar,
.panel-heading,
.composer-actions,
.status-stack {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.topbar {
  margin-bottom: 22px;
  flex-wrap: wrap;
}

.section-label {
  margin: 0 0 6px;
  color: #5b6475;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

h1,
h2,
p {
  margin-top: 0;
}

h1 {
  margin-bottom: 0;
  color: #111827;
  font-size: clamp(1.5rem, 4vw, 2.5rem);
  line-height: 1.2;
}

h2 {
  margin-bottom: 0;
  color: #172033;
  font-size: 1.1rem;
  line-height: 1.25;
}

.status-pill,
.count-chip,
.source-row span,
.doc-state {
  display: inline-flex;
  align-items: center;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 800;
}

.status-pill {
  gap: 8px;
  padding: 9px 12px;
  border: 1px solid #d7ddea;
  background: #fff;
  color: #5b6475;
}

.status-pill.online {
  border-color: rgba(24, 169, 153, 0.28);
  color: #12766d;
}

.status-pill.offline {
  border-color: rgba(225, 82, 65, 0.3);
  color: #ba3d2d;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: currentColor;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.ghost-button,
.secondary-button,
.primary-button,
.mode-switch button,
.suggestion-btn {
  min-height: 38px;
  border-radius: 8px;
  border: 1px solid #d7ddea;
  padding: 0 14px;
  color: #263247;
  font-size: 0.86rem;
  font-weight: 800;
  transition: all 160ms ease;
}

.ghost-button,
.secondary-button,
.suggestion-btn {
  background: #fff;
}

.ghost-button:hover,
.secondary-button:hover,
.suggestion-btn:hover {
  border-color: #1b7f78;
  color: #1b7f78;
}

.primary-button {
  border-color: #1b7f78;
  background: #1b7f78;
  color: #fff;
}

.primary-button:hover:not(:disabled) {
  background: #155d56;
  border-color: #155d56;
}

.primary-button:disabled {
  opacity: 0.55;
}

.error-banner {
  display: flex;
  gap: 12px;
  align-items: flex-start;
  padding: 12px;
  margin-bottom: 12px;
  border: 1px solid #fca5a5;
  border-radius: 8px;
  background: #fef2f2;
  color: #991b1b;
  font-size: 0.9rem;
}

.error-icon {
  flex-shrink: 0;
  font-size: 1.2rem;
}

.error-banner strong {
  display: block;
  margin-bottom: 2px;
}

.error-banner p {
  margin: 0;
  font-size: 0.85rem;
}

.close-error {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  padding: 0;
  border: none;
  background: transparent;
  color: #991b1b;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
}

.insight-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 14px;
  margin-bottom: 18px;
}

.metric-card,
.chat-panel,
.upload-card,
.settings-card,
.activity-card {
  border: 1px solid #dfe5ef;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.06);
}

.metric-card {
  padding: 16px;
}

.metric-card span,
.metric-card small,
.document-row span,
.timeline small {
  color: #697386;
  font-size: 0.82rem;
}

.metric-card strong {
  display: block;
  margin: 8px 0 5px;
  color: #172033;
  font-size: 1.7rem;
  line-height: 1;
}

.content-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(340px, 420px);
  gap: 18px;
  align-items: start;
}

.chat-panel {
  display: flex;
  flex-direction: column;
  padding: 20px;
}

.panel-heading {
  margin-bottom: 14px;
}

.panel-heading.compact {
  margin-bottom: 14px;
  gap: 12px;
}

.suggestion-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.suggestion-btn {
  flex: 1;
  min-width: 150px;
}

.messages {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  height: 480px;
  padding: 12px;
  margin-bottom: 12px;
  border: 1px solid #e4e9f2;
  border-radius: 8px;
  background: #fafbfc;
  overflow-y: auto;
}

.message {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr);
  gap: 12px;
}

.message.user {
  grid-template-columns: minmax(0, 1fr) 36px;
  direction: rtl;
}

.message.user > .avatar {
  order: 2;
}

.avatar {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 8px;
  background: #e8f7f4;
  color: #1b7f78;
  font-weight: 800;
  font-size: 0.9rem;
}

.message.user .avatar {
  background: #dbeafe;
  color: #1e40af;
}

.message-body {
  direction: ltr;
  min-width: 0;
}

.message-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.message-meta strong {
  font-size: 0.9rem;
  color: #263247;
}

.message-meta span {
  font-size: 0.78rem;
  color: #697386;
}

.message-text {
  margin: 0;
  color: #263247;
  font-size: 0.95rem;
  line-height: 1.5;
  word-wrap: break-word;
}

.source-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

.source-row span {
  padding: 4px 8px;
  background: #e8f7f4;
  color: #1b7f78;
  border-radius: 4px;
  font-size: 0.75rem;
}

.composer {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 10px;
  border-top: 1px solid #e4e9f2;
}

.composer textarea {
  padding: 10px;
  border: 1px solid #d7ddea;
  border-radius: 8px;
  background: #fff;
  font-size: 0.9rem;
  line-height: 1.5;
  resize: vertical;
}

.composer textarea:focus {
  outline: none;
  border-color: #1b7f78;
  box-shadow: 0 0 0 3px rgba(27, 127, 120, 0.1);
}

.composer-actions {
  display: flex;
  gap: 10px;
  align-items: center;
}

.char-count {
  color: #697386;
  font-size: 0.85rem;
  margin-left: auto;
}

.knowledge-panel {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.upload-card,
.settings-card,
.activity-card {
  padding: 14px;
}

.count-chip {
  padding: 4px 8px;
  background: #e8f7f4;
  color: #1b7f78;
  border-radius: 4px;
}

.dropzone {
  display: grid;
  place-items: center;
  gap: 10px;
  padding: 24px;
  border: 2px dashed #d7ddea;
  border-radius: 8px;
  background: #f8fafc;
  cursor: pointer;
  transition: all 160ms ease;
  position: relative;
  overflow: hidden;
}

.dropzone:hover {
  border-color: #1b7f78;
  background: #f0fdfb;
}

.dropzone.uploading {
  opacity: 0.6;
  pointer-events: none;
}

.dropzone input {
  display: none;
}

.upload-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 8px;
  background: #1b7f78;
  color: #fff;
  font-size: 1.6rem;
  font-weight: 300;
  animation: spin 2s linear infinite;
}

.dropzone:not(.uploading) .upload-icon {
  animation: none;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.dropzone strong,
.dropzone small {
  display: block;
  text-align: center;
}

.dropzone small {
  max-width: 260px;
  color: #697386;
  line-height: 1.4;
  font-size: 0.85rem;
}

.upload-error {
  padding: 8px 12px;
  margin-top: 8px;
  border: 1px solid #fca5a5;
  border-radius: 6px;
  background: #fef2f2;
  color: #991b1b;
  font-size: 0.85rem;
}

.document-list {
  display: grid;
  gap: 10px;
  margin-top: 14px;
}

.document-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px;
  border: 1px solid #e4e9f2;
  border-radius: 8px;
  background: #fff;
  transition: all 160ms ease;
}

.document-row.failed {
  opacity: 0.6;
}

.document-row strong,
.document-row span {
  display: block;
}

.document-row strong {
  margin-bottom: 4px;
  font-size: 0.9rem;
  color: #263247;
}

.doc-state {
  flex: 0 0 auto;
  padding: 5px 8px;
  background: #e8f7f4;
  color: #1b7f78;
  border-radius: 4px;
}

.doc-state.failed {
  background: #fef2f2;
  color: #991b1b;
}

.range-control,
.toggle-row {
  display: grid;
  gap: 10px;
  margin-top: 14px;
  color: #263247;
  font-size: 0.9rem;
  font-weight: 700;
}

.range-control span {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.range-control input,
.toggle-row input {
  accent-color: #1b7f78;
}

.toggle-row {
  grid-template-columns: 18px 1fr;
  align-items: center;
  cursor: pointer;
}

.toggle-row input {
  width: 18px;
  height: 18px;
}

.timeline {
  display: grid;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.timeline li {
  display: grid;
  grid-template-columns: 12px minmax(0, 1fr);
  gap: 10px;
}

.timeline li > span {
  width: 10px;
  height: 10px;
  margin-top: 4px;
  border-radius: 50%;
  background: #6474dd;
  flex-shrink: 0;
}

.timeline strong,
.timeline small {
  display: block;
}

.timeline strong {
  color: #263247;
  font-size: 0.9rem;
}

/* Responsive Design */
@media (max-width: 1200px) {
  .workspace {
    padding: 20px;
  }

  .content-grid {
    grid-template-columns: 1fr;
  }

  .knowledge-panel {
    grid-column: 1 / -1;
  }

  .insight-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .app-shell {
    grid-template-columns: 1fr;
  }

  .side-rail {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: auto;
    flex-direction: row;
    justify-content: space-around;
    padding: 8px;
    z-index: 1000;
  }

  .workspace {
    padding: 14px 12px 80px;
  }

  .topbar,
  .panel-heading,
  .composer-actions,
  .status-stack {
    flex-direction: column;
    align-items: stretch;
  }

  .topbar h1 {
    font-size: 1.5rem;
  }

  .insight-grid {
    grid-template-columns: 1fr;
  }

  .content-grid,
  .knowledge-panel {
    grid-template-columns: 1fr;
  }

  .messages {
    height: 300px;
  }

  .ghost-button,
  .secondary-button,
  .primary-button,
  .suggestion-btn {
    width: 100%;
  }

  .suggestion-row {
    flex-direction: column;
  }

  .mode-switch {
    width: 100%;
  }

  .mode-switch button {
    flex: 1;
  }

  .message {
    grid-template-columns: 32px minmax(0, 1fr);
  }

  .message.user {
    grid-template-columns: minmax(0, 1fr) 32px;
  }

  .avatar {
    width: 32px;
    height: 32px;
  }

  .dropzone {
    padding: 16px;
  }

  .composer textarea {
    min-height: 80px;
  }
}

@media (max-width: 480px) {
  .workspace {
    padding: 10px 8px 70px;
  }

  h1 {
    font-size: 1.25rem;
  }

  .metric-card {
    padding: 12px;
  }

  .metric-card strong {
    font-size: 1.4rem;
  }

  .insight-grid {
    gap: 10px;
  }

  .chat-panel,
  .upload-card,
  .settings-card,
  .activity-card {
    padding: 12px;
  }

  .messages {
    height: 250px;
  }

  .side-rail {
    gap: 8px;
    padding: 6px;
  }

  .brand-mark,
  .rail-button {
    width: 38px;
    height: 38px;
    font-size: 0.9rem;
  }
}
</style>
