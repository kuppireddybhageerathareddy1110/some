# Packages

## artifacts\api-server\package.json

### dependencies
- @workspace/api-zod: file:../../lib/api-zod
- @workspace/db: file:../../lib/db
- cookie-parser: ^1.4.7
- cors: ^2.8.6
- drizzle-orm: ^0.45.2
- express: ^5.2.1
- pino: ^9.14.0
- pino-http: ^10.5.0

### devDependencies
- @types/cookie-parser: ^1.4.10
- @types/cors: ^2.8.19
- @types/express: ^5.0.6
- @types/node: ^25.3.3
- esbuild: 0.25.8
- esbuild-plugin-pino: ^2.3.3
- pino-pretty: ^13.1.3
- thread-stream: 3.1.0

## artifacts\mockup-sandbox\package.json

### devDependencies
- @hookform/resolvers: ^3.10.0
- @radix-ui/react-accordion: ^1.2.12
- @radix-ui/react-alert-dialog: ^1.1.15
- @radix-ui/react-aspect-ratio: ^1.1.8
- @radix-ui/react-avatar: ^1.1.11
- @radix-ui/react-checkbox: ^1.3.3
- @radix-ui/react-collapsible: ^1.1.12
- @radix-ui/react-context-menu: ^2.2.16
- @radix-ui/react-dialog: ^1.1.15
- @radix-ui/react-dropdown-menu: ^2.1.16
- @radix-ui/react-hover-card: ^1.1.15
- @radix-ui/react-label: ^2.1.8
- @radix-ui/react-menubar: ^1.1.16
- @radix-ui/react-navigation-menu: ^1.2.14
- @radix-ui/react-popover: ^1.1.15
- @radix-ui/react-progress: ^1.1.8
- @radix-ui/react-radio-group: ^1.3.8
- @radix-ui/react-scroll-area: ^1.2.10
- @radix-ui/react-select: ^2.2.6
- @radix-ui/react-separator: ^1.1.8
- @radix-ui/react-slider: ^1.3.6
- @radix-ui/react-slot: ^1.2.4
- @radix-ui/react-switch: ^1.2.6
- @radix-ui/react-tabs: ^1.1.13
- @radix-ui/react-toast: ^1.2.15
- @radix-ui/react-toggle: ^1.1.10
- @radix-ui/react-toggle-group: ^1.1.11
- @radix-ui/react-tooltip: ^1.2.8
- @replit/vite-plugin-cartographer: ^0.5.1
- @replit/vite-plugin-runtime-error-modal: ^0.0.6
- @tailwindcss/vite: ^4.1.14
- @types/node: ^25.3.3
- @types/react: ^19.2.0
- @types/react-dom: ^19.2.0
- @vitejs/plugin-react: ^5.0.4
- chokidar: ^4.0.3
- class-variance-authority: ^0.7.1
- clsx: ^2.1.1
- cmdk: ^1.1.1
- date-fns: ^3.6.0
- embla-carousel-react: ^8.6.0
- fast-glob: ^3.3.3
- framer-motion: ^12.23.24
- input-otp: ^1.4.2
- lucide-react: ^0.545.0
- next-themes: ^0.4.6
- react: 19.1.0
- react-day-picker: ^9.14.0
- react-dom: 19.1.0
- react-hook-form: ^7.75.0
- react-resizable-panels: ^2.1.9
- recharts: ^2.15.4
- sonner: ^2.0.7
- tailwindcss: ^4.1.14
- tailwindcss-animate: ^1.0.7
- tailwind-merge: ^3.3.1
- tw-animate-css: ^1.4.0
- vaul: ^1.1.2
- vite: ^7.3.2
- zod: ^3.25.76

## artifacts\rag-api\requirements.txt

``text
fastapi==0.115.5
uvicorn[standard]==0.32.1
python-multipart==0.0.12
langchain==0.3.14
langchain-community==0.3.14
langchain-openai==0.2.14
langgraph==0.2.60
pypdf==5.1.0
aiosqlite==0.20.0
python-dotenv==1.0.1
openai>=1.58.1,<2.0.0
``

## artifacts\rag-chatbot\package.json

### dependencies
- react-markdown: ^10.1.0

### devDependencies
- @hookform/resolvers: ^3.10.0
- @radix-ui/react-accordion: ^1.2.4
- @radix-ui/react-alert-dialog: ^1.1.7
- @radix-ui/react-aspect-ratio: ^1.1.3
- @radix-ui/react-avatar: ^1.1.4
- @radix-ui/react-checkbox: ^1.1.5
- @radix-ui/react-collapsible: ^1.1.4
- @radix-ui/react-context-menu: ^2.2.7
- @radix-ui/react-dialog: ^1.1.7
- @radix-ui/react-dropdown-menu: ^2.1.7
- @radix-ui/react-hover-card: ^1.1.7
- @radix-ui/react-label: ^2.1.3
- @radix-ui/react-menubar: ^1.1.7
- @radix-ui/react-navigation-menu: ^1.2.6
- @radix-ui/react-popover: ^1.1.7
- @radix-ui/react-progress: ^1.1.3
- @radix-ui/react-radio-group: ^1.2.4
- @radix-ui/react-scroll-area: ^1.2.4
- @radix-ui/react-select: ^2.1.7
- @radix-ui/react-separator: ^1.1.3
- @radix-ui/react-slider: ^1.2.4
- @radix-ui/react-slot: ^1.2.0
- @radix-ui/react-switch: ^1.1.4
- @radix-ui/react-tabs: ^1.1.4
- @radix-ui/react-toast: ^1.2.7
- @radix-ui/react-toggle: ^1.1.3
- @radix-ui/react-toggle-group: ^1.1.3
- @radix-ui/react-tooltip: ^1.2.0
- @replit/vite-plugin-cartographer: ^0.5.1
- @replit/vite-plugin-dev-banner: ^0.1.1
- @replit/vite-plugin-runtime-error-modal: ^0.0.6
- @tailwindcss/typography: ^0.5.15
- @tailwindcss/vite: ^4.1.14
- @tanstack/react-query: ^5.90.21
- @types/node: ^25.3.3
- @types/react: ^19.2.0
- @types/react-dom: ^19.2.0
- @vitejs/plugin-react: ^5.0.4
- @workspace/api-client-react: file:../../lib/api-client-react
- class-variance-authority: ^0.7.1
- clsx: ^2.1.1
- cmdk: ^1.1.1
- date-fns: ^3.6.0
- embla-carousel-react: ^8.6.0
- framer-motion: ^12.23.24
- input-otp: ^1.4.2
- lucide-react: ^0.545.0
- next-themes: ^0.4.6
- react: 19.1.0
- react-day-picker: ^9.11.1
- react-dom: 19.1.0
- react-hook-form: ^7.55.0
- react-icons: ^5.4.0
- react-resizable-panels: ^2.1.7
- recharts: ^2.15.2
- sonner: ^2.0.7
- tailwindcss: ^4.1.14
- tailwind-merge: ^3.3.1
- tw-animate-css: ^1.4.0
- vaul: ^1.1.2
- vite: ^7.3.2
- wouter: ^3.3.5
- zod: ^3.25.76

## lib\api-client-react\package.json

### dependencies
- @tanstack/react-query: ^5.90.21

### peerDependencies
- react: >=18

## lib\api-spec\package.json

### devDependencies
- orval: ^8.9.1

## lib\api-zod\package.json

### dependencies
- zod: ^3.25.76

## lib\db\package.json

### dependencies
- drizzle-orm: ^0.45.2
- drizzle-zod: ^0.8.3
- pg: ^8.20.0
- zod: ^3.25.76

### devDependencies
- @types/node: ^25.3.3
- @types/pg: ^8.20.0
- drizzle-kit: ^0.31.10

## package.json

### devDependencies
- prettier: ^3.8.3
- typescript: ~5.9.3

## pyproject.toml

``text
[project]
name = "repl-nix-workspace"
version = "0.1.0"
description = "Add your description here"
requires-python = ">=3.12,<3.13"
dependencies = []

[[tool.uv.index]]
explicit = true
name = "pytorch-cpu"
url = "https://download.pytorch.org/whl/cpu"

[tool.uv.sources]
AA-module = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
ABlooper = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
AnalysisG = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
AutoRAG = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
BERTeam = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
BxTorch = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
Byaldi = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
CALM-Pytorch = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
COPEX-high-rate-compression-quality-metrics = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
CityLearn = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
CoCa-pytorch = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
CoLT5-attention = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
ComfyUI-EasyNodes = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
Crawl4AI = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
DALL-E = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
DI-toolkit = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
DatasetRising = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
DeepCache = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
DeepMatter = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
Draugr = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
ESRNN = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
En-transformer = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
ExpoSeq = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
FLAML = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
FSRS-Optimizer = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
GANDLF = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
GQLAlchemy = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
GhostScan = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
GraKeL = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
HEBO = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
IOPaint = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
ISLP = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
InvokeAI = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
JAEN = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
KapoorLabs-Lightning = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
LightAutoML = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
LingerGRN = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
MMEdu = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
MRzeroCore = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
Modeva = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
NeuralFoil = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
NiMARE = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
NinjaTools = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
OpenHosta = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
OpenNMT-py = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
POT = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
PVNet = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
PaLM-rlhf-pytorch = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
PepperPepper = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
PiML = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
Poutyne = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
QNCP = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
RAGatouille = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
RareGO = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
RealtimeSTT = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
RelevanceAI-Workflows-Core = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
Resemblyzer = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
ScandEval = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
Simba-UW-tf-dev = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
SwissArmyTransformer = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
TPOT = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
TTS = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
TorchCRF = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
TotalSegmentator = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
UtilsRL = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
WhisperSpeech = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
XAISuite = [{ index = "pytorch-cpu", marker = "platform_system == 'Linux'" }]
``

## scripts\package.json

### devDependencies
- @types/node: ^25.3.3
- tsx: ^4.21.0

