from django.db import models
from django.utils import timezone


class Service(models.Model):
    """IT Services offered by AKS Global Tech"""
    title = models.CharField(max_length=200)
    description = models.TextField()
    icon = models.CharField(max_length=100, blank=True, help_text="FontAwesome or custom icon class")
    price_start = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    duration = models.CharField(max_length=100, blank=True, help_text="e.g. 2 Weeks, 1 Month")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(default=timezone.now)

    class Meta:
        ordering = ['title']

    def __str__(self):
        return self.title


class Client(models.Model):
    """Client Details"""
    name = models.CharField(max_length=200)
    email = models.EmailField()
    company_name = models.CharField(max_length=200, blank=True)
    phone = models.CharField(max_length=15, blank=True)
    address = models.TextField(blank=True)
    website = models.URLField(blank=True)
    created_at = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return self.name


class Project(models.Model):
    """Projects done for clients"""
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name='projects')
    service = models.ForeignKey(Service, on_delete=models.SET_NULL, null=True, related_name='projects')
    title = models.CharField(max_length=200)
    description = models.TextField()
    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True)
    project_url = models.URLField(blank=True)
    status = models.CharField(
        max_length=50,
        choices=[
            ('Ongoing', 'Ongoing'),
            ('Completed', 'Completed'),
            ('On Hold', 'On Hold'),
        ],
        default='Ongoing'
    )
    technologies_used = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return self.title


class Employee(models.Model):
    """Company Team Members"""
    name = models.CharField(max_length=150)
    designation = models.CharField(max_length=150)
    email = models.EmailField(blank=True)
    phone = models.CharField(max_length=15, blank=True)
    bio = models.TextField(blank=True)
    photo = models.ImageField(upload_to='employees/', blank=True, null=True)
    linkedin = models.URLField(blank=True)
    github = models.URLField(blank=True)
    join_date = models.DateField(default=timezone.now)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return f"{self.name} ({self.designation})"


class InternshipProgram(models.Model):
    """Available Internship Programs"""
    title = models.CharField(max_length=200)
    description = models.TextField()
    duration = models.CharField(max_length=100, help_text="e.g. 1 Month, 3 Months")
    skills_required = models.CharField(max_length=200, help_text="Comma-separated skills")
    mode = models.CharField(
        max_length=50,
        choices=[
            ('Online', 'Online'),
            ('Offline', 'Offline'),
            ('Hybrid', 'Hybrid')
        ],
        default='Online'
    )
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return self.title


class InternshipApplication(models.Model):
    """Applications submitted for internships"""
    program = models.ForeignKey(InternshipProgram, on_delete=models.CASCADE, related_name='applications')
    full_name = models.CharField(max_length=200)
    email = models.EmailField()
    phone = models.CharField(max_length=15)
    college_name = models.CharField(max_length=200)
    degree = models.CharField(max_length=100)
    resume = models.FileField(upload_to='resumes/')
    applied_at = models.DateTimeField(default=timezone.now)
    status = models.CharField(
        max_length=50,
        choices=[
            ('Pending', 'Pending'),
            ('Shortlisted', 'Shortlisted'),
            ('Selected', 'Selected'),
            ('Rejected', 'Rejected')
        ],
        default='Pending'
    )

    def __str__(self):
        return f"{self.full_name} - {self.program.title}"


class Testimonial(models.Model):
    """Client or Intern Testimonials"""
    name = models.CharField(max_length=150)
    role = models.CharField(max_length=150, blank=True)
    message = models.TextField()
    rating = models.PositiveSmallIntegerField(default=5)
    image = models.ImageField(upload_to='testimonials/', blank=True, null=True)
    created_at = models.DateTimeField(default=timezone.now)
    is_approved = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.name} ({self.role})"


class ContactMessage(models.Model):
    """Messages from Contact Us form"""
    name = models.CharField(max_length=150)
    email = models.EmailField()
    phone=models.CharField(max_length=14,null=True)
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(default=timezone.now)
    is_read = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.name} - {self.subject}"





from django.db import models
from django.utils.text import slugify
from django.contrib.auth.models import User

# Category model
class BlogCategory(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True, blank=True)
    description = models.TextField(blank=True, null=True)

    class Meta:
        verbose_name = "Blog Category"
        verbose_name_plural = "Blog Categories"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.name)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.name


# Variant model (like Draft, Published, Featured)
class BlogVariant(models.Model):
    name = models.CharField(max_length=50, unique=True)
    description = models.TextField(blank=True, null=True)

    class Meta:
        verbose_name = "Blog Variant"
        verbose_name_plural = "Blog Variants"

    def __str__(self):
        return self.name


# Blog model
class Blog(models.Model):
    title = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True, blank=True)
    author = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    content = models.TextField()
    category = models.ForeignKey(BlogCategory, on_delete=models.SET_NULL, null=True)
    variant = models.ForeignKey(BlogVariant, on_delete=models.SET_DEFAULT, default=1)
    image = models.ImageField(upload_to='blogs/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_active = models.BooleanField(default=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = "Blog"
        verbose_name_plural = "Blogs"

    def save(self, *args, **kwargs):
        if not self.slug:
            self.slug = slugify(self.title)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.title
