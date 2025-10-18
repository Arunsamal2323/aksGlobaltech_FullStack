from rest_framework import serializers
from .models import (
    Service, Client, Project, Employee,
    InternshipProgram, InternshipApplication,
    Testimonial, ContactMessage
)


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = '__all__'


class ClientSerializer(serializers.ModelSerializer):
    class Meta:
        model = Client
        fields = '__all__'


class ProjectSerializer(serializers.ModelSerializer):
    client = ClientSerializer(read_only=True)
    service = ServiceSerializer(read_only=True)

    client_id = serializers.PrimaryKeyRelatedField(
        queryset=Client.objects.all(), source='client', write_only=True
    )
    service_id = serializers.PrimaryKeyRelatedField(
        queryset=Service.objects.all(), source='service', write_only=True
    )

    class Meta:
        model = Project
        fields = [
            'id', 'client', 'client_id', 'service', 'service_id',
            'title', 'description', 'start_date', 'end_date',
            'project_url', 'status', 'technologies_used', 'created_at'
        ]


class EmployeeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = '__all__'


class InternshipProgramSerializer(serializers.ModelSerializer):
    class Meta:
        model = InternshipProgram
        fields = '__all__'


class InternshipApplicationSerializer(serializers.ModelSerializer):
    program = InternshipProgramSerializer(read_only=True)
    program_id = serializers.PrimaryKeyRelatedField(
        queryset=InternshipProgram.objects.all(),
        source='program',
        write_only=True
    )

    class Meta:
        model = InternshipApplication
        fields = [
            'id', 'program', 'program_id', 'full_name', 'email',
            'phone', 'college_name', 'degree', 'resume',
            'status', 'applied_at'
        ]


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = '__all__'


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = '__all__'










from rest_framework import serializers
from .models import Blog, BlogCategory, BlogVariant
from django.contrib.auth.models import User

# Serializer for BlogCategory
class BlogCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogCategory
        fields = ['id', 'name', 'slug', 'description']
        read_only_fields = ['id', 'slug']


# Serializer for BlogVariant
class BlogVariantSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogVariant
        fields = ['id', 'name', 'description']
        read_only_fields = ['id']


# Serializer for Blog
class BlogSerializer(serializers.ModelSerializer):
    author = serializers.StringRelatedField(read_only=True)  # shows username
    category = BlogCategorySerializer(read_only=True)
    variant = BlogVariantSerializer(read_only=True)
    
    # Write-only fields for creating/updating
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=BlogCategory.objects.all(), source='category', write_only=True
    )
    variant_id = serializers.PrimaryKeyRelatedField(
        queryset=BlogVariant.objects.all(), source='variant', write_only=True
    )

    class Meta:
        model = Blog
        fields = [
            'id', 'title', 'slug', 'author', 'content', 
            'category', 'category_id', 'variant', 'variant_id', 
            'image', 'created_at', 'updated_at', 'is_active'
        ]
        read_only_fields = ['id', 'slug', 'created_at', 'updated_at', 'author']

    def create(self, validated_data):
        # Optional: Ensure author is set if not coming from view
        author = self.context['request'].user if 'request' in self.context else None
        return Blog.objects.create(author=author, **validated_data)
