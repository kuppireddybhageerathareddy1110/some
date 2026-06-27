from rest_framework import serializers
from .models import Document
import os

MAX_FILE_SIZE_MB = int(os.getenv('MAX_FILE_SIZE_MB', 50))
MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024


class PDFUploadSerializer(serializers.Serializer):
    file = serializers.FileField()

    def validate_file(self, value):
        """Validate PDF file"""
        # Check file size
        if value.size > MAX_FILE_SIZE_BYTES:
            raise serializers.ValidationError(
                f"File size exceeds maximum allowed size of {MAX_FILE_SIZE_MB}MB"
            )

        # Check file extension
        if not value.name.lower().endswith('.pdf'):
            raise serializers.ValidationError("Only PDF files are allowed")

        # Check MIME type
        if value.content_type and value.content_type != 'application/pdf':
            raise serializers.ValidationError("File must be a valid PDF")

        return value


class DocumentSerializer(serializers.ModelSerializer):
    size = serializers.SerializerMethodField()

    class Meta:
        model = Document
        fields = ['id', 'file', 'uploaded_at', 'size']

    def get_size(self, obj):
        return obj.file.size if obj.file else 0
