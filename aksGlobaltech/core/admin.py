from django.contrib import admin
from .models import *


# ✅ Custom Branding for AKS Global Tech Admin Panel

admin.site.site_header = "AKS GlobalTech Admin"
admin.site.site_title = "AKS GlobalTech | Dashboard"
admin.site.index_title = "Welcome to AKS GlobalTech Administration"



@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ('title', 'price_start', 'duration', 'is_active', 'created_at')
    list_filter = ('is_active',)
    search_fields = ('title', 'description')
    ordering = ('title',)
    readonly_fields = ('created_at',)


@admin.register(Client)
class ClientAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'company_name', 'phone', 'created_at')
    search_fields = ('name', 'email', 'company_name')
    ordering = ('-created_at',)
    readonly_fields = ('created_at',)


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ('title', 'client', 'service', 'status', 'start_date', 'end_date')
    list_filter = ('status', 'service')
    search_fields = ('title', 'client__name', 'technologies_used')
    ordering = ('-start_date',)
    readonly_fields = ('created_at',)


@admin.register(Employee)
class EmployeeAdmin(admin.ModelAdmin):
    list_display = ('name', 'designation', 'email', 'is_active', 'join_date')
    list_filter = ('is_active',)
    search_fields = ('name', 'designation', 'email')
    ordering = ('name',)
    readonly_fields = ('join_date',)


@admin.register(InternshipProgram)
class InternshipProgramAdmin(admin.ModelAdmin):
    list_display = ('title', 'duration', 'mode', 'is_active', 'created_at')
    list_filter = ('mode', 'is_active')
    search_fields = ('title', 'skills_required')
    readonly_fields = ('created_at',)
    ordering = ('title',)


@admin.register(InternshipApplication)
class InternshipApplicationAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'program', 'email', 'phone', 'status', 'applied_at')
    list_filter = ('status', 'program')
    search_fields = ('full_name', 'email', 'college_name')
    readonly_fields = ('applied_at',)
    ordering = ('-applied_at',)


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ('name', 'role', 'rating', 'is_approved', 'created_at')
    list_filter = ('is_approved',)
    search_fields = ('name', 'message')
    readonly_fields = ('created_at',)
    ordering = ('-created_at',)


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'subject', 'is_read', 'created_at')
    list_filter = ('is_read',)
    search_fields = ('name', 'email', 'subject', 'message')
    readonly_fields = ('created_at',)
    ordering = ('-created_at',)









# Register BlogCategory
@admin.register(BlogCategory)
class BlogCategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'description')
    prepopulated_fields = {'slug': ('name',)}
    search_fields = ('name', 'description')


# Register BlogVariant
@admin.register(BlogVariant)
class BlogVariantAdmin(admin.ModelAdmin):
    list_display = ('name', 'description')
    search_fields = ('name', 'description')


# Register Blog
@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):
    list_display = ('title', 'author', 'category', 'variant', 'created_at', 'is_active')
    list_filter = ('category', 'variant', 'is_active', 'created_at')
    search_fields = ('title', 'content', 'author__username')
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'created_at'
    ordering = ('-created_at',)
    list_editable = ('is_active',)
