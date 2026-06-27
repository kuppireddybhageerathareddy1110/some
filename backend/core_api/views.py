import os
import logging

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.renderers import JSONRenderer, BrowsableAPIRenderer
from rest_framework import status

from langchain_community.document_loaders import PyPDFLoader
from ai.vector_store import build_vector_store
from ai.agents import agent_app
from .models import Document
from .serializers import PDFUploadSerializer

logger = logging.getLogger(__name__)

MAX_FILE_SIZE_MB = int(os.getenv('MAX_FILE_SIZE_MB', 50))
MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024


# -------------------------
# Health Check
# -------------------------
class HealthCheck(APIView):
    renderer_classes = [JSONRenderer, BrowsableAPIRenderer]

    def get(self, request):
        groq_key = bool(os.getenv("GROQ_API_KEY"))
        return Response({
            "status": "Agentic RAG backend running",
            "llm_configured": groq_key,
            "version": "1.0.0",
            "message": "Backend is healthy and ready for requests" if groq_key else "Warning: GROQ_API_KEY not configured"
        })


# -------------------------
# Upload PDF with Validation
# -------------------------
class UploadPDFView(APIView):
    parser_classes = [MultiPartParser, FormParser]
    renderer_classes = [JSONRenderer, BrowsableAPIRenderer]
    serializer_class = PDFUploadSerializer

    def get(self, request):
        return Response({
            "message": "Upload a PDF using POST",
            "endpoint": "/api/upload/",
            "method": "POST",
            "form_field": "file",
            "max_file_size_mb": MAX_FILE_SIZE_MB,
            "accepted_format": "application/pdf"
        })

    def post(self, request):
        try:
            serializer = self.serializer_class(data=request.data)

            if not serializer.is_valid():
                logger.warning(f"Invalid PDF upload: {serializer.errors}")
                return Response(
                    {"error": "Invalid file", "details": serializer.errors},
                    status=status.HTTP_400_BAD_REQUEST
                )

            file = serializer.validated_data["file"]

            # Validate file size
            if file.size > MAX_FILE_SIZE_BYTES:
                logger.warning(f"File too large: {file.size} bytes")
                return Response(
                    {
                        "error": f"File size exceeds limit of {MAX_FILE_SIZE_MB}MB",
                        "file_size_mb": file.size / (1024 * 1024)
                    },
                    status=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE
                )

            # Validate file is actually a PDF
            if file.content_type != "application/pdf" and not file.name.lower().endswith('.pdf'):
                logger.warning(f"Invalid file type: {file.content_type}")
                return Response(
                    {"error": "File must be a valid PDF"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            # Create document record
            doc = Document.objects.create(file=file)
            logger.info(f"Created document record: {doc.id}")

            # Load and index PDF
            try:
                loader = PyPDFLoader(doc.file.path)
                documents = loader.load()

                if not documents:
                    logger.warning(f"PDF loaded but contains no text: {doc.id}")
                    doc.delete()
                    return Response(
                        {"error": "PDF file is empty or contains no extractable text"},
                        status=status.HTTP_400_BAD_REQUEST
                    )

                build_vector_store(documents)
                logger.info(f"Successfully indexed PDF: {doc.id} with {len(documents)} pages")

                return Response(
                    {
                        "message": "PDF uploaded and indexed successfully",
                        "document_id": doc.id,
                        "file_name": file.name,
                        "pages": len(documents)
                    },
                    status=status.HTTP_201_CREATED
                )
            except Exception as e:
                logger.error(f"Error indexing PDF: {e}")
                doc.delete()
                return Response(
                    {"error": f"Failed to index PDF: {str(e)}"},
                    status=status.HTTP_500_INTERNAL_SERVER_ERROR
                )

        except Exception as e:
            logger.error(f"Unexpected error in UploadPDFView: {e}")
            return Response(
                {"error": "An unexpected error occurred during upload"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


# -------------------------
# Ask Question (RAG)
# -------------------------
class AskQuestionView(APIView):
    renderer_classes = [JSONRenderer, BrowsableAPIRenderer]

    def post(self, request):
        try:
            question = request.data.get("question", "").strip()

            if not question:
                return Response(
                    {"error": "Question field is required and cannot be empty"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            if len(question) > 1000:
                return Response(
                    {"error": "Question exceeds maximum length of 1000 characters"},
                    status=status.HTTP_400_BAD_REQUEST
                )

            # Check if GROQ API key is configured
            if not os.getenv("GROQ_API_KEY"):
                logger.error("GROQ_API_KEY not configured")
                return Response(
                    {"error": "LLM not configured. Please set GROQ_API_KEY environment variable"},
                    status=status.HTTP_503_SERVICE_UNAVAILABLE
                )

            logger.info(f"Processing question: {question[:50]}...")
            result = agent_app.invoke({"question": question})

            return Response({
                "answer": result.get("answer", "No answer generated"),
                "sources": result.get("sources", ["retrieved context"]),
            })

        except ValueError as e:
            logger.warning(f"ValueError in ask question: {e}")
            return Response(
                {"error": f"Invalid input: {str(e)}"},
                status=status.HTTP_400_BAD_REQUEST
            )
        except RuntimeError as e:
            logger.warning(f"RuntimeError in ask question: {e}")
            return Response(
                {"error": str(e)},
                status=status.HTTP_400_BAD_REQUEST
            )
        except Exception as e:
            logger.error(f"Unexpected error in ask question: {e}")
            return Response(
                {"error": "Failed to process question. Please try again."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )


# -------------------------
# List Documents
# -------------------------
class ListDocumentsView(APIView):
    renderer_classes = [JSONRenderer, BrowsableAPIRenderer]

    def get(self, request):
        try:
            documents = Document.objects.all().order_by('-uploaded_at')
            return Response({
                "documents": [
                    {
                        "id": doc.id,
                        "name": doc.file.name.split('/')[-1],
                        "size": doc.file.size,
                        "uploaded_at": doc.uploaded_at,
                    }
                    for doc in documents
                ]
            })
        except Exception as e:
            logger.error(f"Error listing documents: {e}")
            return Response(
                {"error": "Failed to list documents"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
