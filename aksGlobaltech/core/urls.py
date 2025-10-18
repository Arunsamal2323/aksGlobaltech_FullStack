from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import *

router = DefaultRouter()

router.register(r'services', ServiceViewSet, basename='service')
router.register(r'clients', ClientViewSet, basename='client')
router.register(r'projects', ProjectViewSet, basename='project')
router.register(r'employees', EmployeeViewSet, basename='employee')
router.register(r'internship-programs', InternshipProgramViewSet, basename='internshipprogram')
router.register(r'internship-applications', InternshipApplicationViewSet, basename='internshipapplication')
router.register(r'testimonials', TestimonialViewSet, basename='testimonial')
router.register(r'contact-messages', ContactMessageViewSet, basename='contactmessage')


urlpatterns = [
    path('', include(router.urls)),

    path('blogs/', BlogListView.as_view(), name='blogs-list'),
    # Detail view by slug
    path('blogs/<slug:slug>/', BlogDetailView.as_view(), name='blogs-detail'),

]

