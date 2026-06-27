from django.urls import path
from .views import UploadPDFView, AskQuestionView, HealthCheck, ListDocumentsView

urlpatterns = [
    path("", HealthCheck.as_view(), name="health"),
    path("upload/", UploadPDFView.as_view(), name="upload"),
    path("ask/", AskQuestionView.as_view(), name="ask"),
    path("documents/", ListDocumentsView.as_view(), name="documents"),
]
