from rest_framework import viewsets, permissions, filters
from django_filters.rest_framework import DjangoFilterBackend
from .models import (
    Service, Client, Project, Employee,
    InternshipProgram, InternshipApplication,
    Testimonial, ContactMessage
)
from .serializers import (
    ServiceSerializer, ClientSerializer, ProjectSerializer, EmployeeSerializer,
    InternshipProgramSerializer, InternshipApplicationSerializer,
    TestimonialSerializer, ContactMessageSerializer
)


# Optional: Pagination Class (Reusable)
from rest_framework.pagination import PageNumberPagination


class StandardPagination(PageNumberPagination):
    page_size = 10
    page_size_query_param = 'page_size'
    max_page_size = 50


# --- SERVICE ---
class ServiceViewSet(viewsets.ModelViewSet):
    queryset = Service.objects.filter(is_active=True).order_by('title')
    serializer_class = ServiceSerializer
    permission_classes = [permissions.AllowAny]
    pagination_class = StandardPagination
    filter_backends = [filters.SearchFilter, DjangoFilterBackend]
    search_fields = ['title', 'description']
    filterset_fields = ['is_active']


# --- CLIENT ---
class ClientViewSet(viewsets.ModelViewSet):
    queryset = Client.objects.all().order_by('-created_at')
    serializer_class = ClientSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    pagination_class = StandardPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'company_name', 'email']


# --- PROJECT ---
class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.select_related('client', 'service').order_by('-created_at')
    serializer_class = ProjectSerializer
    permission_classes = [permissions.AllowAny]
    pagination_class = StandardPagination
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['status', 'service']
    search_fields = ['title', 'technologies_used', 'client__name']


# --- EMPLOYEE ---
class EmployeeViewSet(viewsets.ModelViewSet):
    queryset = Employee.objects.filter(is_active=True).order_by('name')
    serializer_class = EmployeeSerializer
    permission_classes = [permissions.AllowAny]
    pagination_class = StandardPagination
    search_fields = ['name', 'designation']


# --- INTERNSHIP PROGRAM ---
class InternshipProgramViewSet(viewsets.ModelViewSet):
    queryset = InternshipProgram.objects.filter(is_active=True).order_by('-created_at')
    serializer_class = InternshipProgramSerializer
    permission_classes = [permissions.AllowAny]
    pagination_class = StandardPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ['title', 'skills_required']


# --- INTERNSHIP APPLICATION ---
class InternshipApplicationViewSet(viewsets.ModelViewSet):
    queryset = InternshipApplication.objects.select_related('program').order_by('-applied_at')
    serializer_class = InternshipApplicationSerializer
    permission_classes = [permissions.AllowAny]
    pagination_class = StandardPagination
    filter_backends = [DjangoFilterBackend]
    filterset_fields = ['status', 'program']


# --- TESTIMONIAL ---
class TestimonialViewSet(viewsets.ModelViewSet):
    queryset = Testimonial.objects.filter(is_approved=True).order_by('-created_at')
    serializer_class = TestimonialSerializer
    permission_classes = [permissions.AllowAny]
    pagination_class = StandardPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'message']


from django.core.mail import send_mail, EmailMessage
from django.template.loader import render_to_string
from django.conf import settings


# --- CONTACT MESSAGE ---
class ContactMessageViewSet(viewsets.ModelViewSet):
    queryset = ContactMessage.objects.all().order_by('-created_at')
    serializer_class = ContactMessageSerializer
    permission_classes = [permissions.AllowAny]
    pagination_class = StandardPagination
    filter_backends = [filters.SearchFilter]
    search_fields = ['name', 'email', 'subject']

    def perform_create(self, serializer):
        """Save message and send email notification"""
        instance = serializer.save()

        # ✅ Email to Admin (Notification)
        admin_subject = f"New Contact Message from {instance.name}"
        admin_message = render_to_string('emails/contact_admin.html', {
            'name': instance.name,
            'email': instance.email,
            'phone':instance.phone,
            'subject': instance.subject,
            'message': instance.message,
        })

        send_mail(
            subject=admin_subject,
            message="",
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[settings.DEFAULT_FROM_EMAIL],
            html_message=admin_message
        )

        # ✅ Email to User (Acknowledgement)
        user_subject = "Thank you for contacting AKS Global Tech"
        user_message = render_to_string('emails/contact_user.html', {
            'name': instance.name,
        })

        send_mail(
            subject=user_subject,
            message="",
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[instance.email],
            html_message=user_message
        )






from rest_framework import generics
from rest_framework.permissions import IsAuthenticatedOrReadOnly
from .models import Blog
from .serializers import BlogSerializer

class BlogListView(generics.ListCreateAPIView):
    """
    List all blogs or create a new blog.
    Supports filtering by category_id and variant_id via query params.
    Example:
    /api/blogs/?category=1&variant=2
    """
    serializer_class = BlogSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        queryset = Blog.objects.all()
        category_id = self.request.query_params.get('category')
        variant_id = self.request.query_params.get('variant')
        
        if category_id:
            queryset = queryset.filter(category_id=category_id)
        if variant_id:
            queryset = queryset.filter(variant_id=variant_id)
        
        return queryset

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)


class BlogDetailView(generics.RetrieveUpdateDestroyAPIView):
    """
    Retrieve, update, or delete a blog by its slug.
    """
    queryset = Blog.objects.all()
    serializer_class = BlogSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_field = 'slug'
