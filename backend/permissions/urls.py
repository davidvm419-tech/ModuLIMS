from django.urls import path, include
from rest_framework.routers import DefaultRouter    
from .views import PermissionsViewSet

"""
Router will create the paths for every method 
in the corresponding view
"""
router = DefaultRouter()  

# permissions urls
router.register(r'user-permissions', PermissionsViewSet, basename='user-permissions')

urlpatterns = [
    path('', include(router.urls))
]