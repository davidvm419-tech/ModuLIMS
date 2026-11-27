from django.contrib.auth import authenticate
from django.db import transaction
from django.shortcuts import get_object_or_404
from lims.constants import events_dict
from .models import Role, Permissions
from .serializers import RoleSerializer, PermissionsSerializer    
from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

STANDARD_ERROR_MESSAGE = 'Se requiere de una justificación para modificar los permisos del usuario'

class PermissionsViewSet(viewsets.ModelViewSet):
    """
    This view will get the entire user endpoint for the frontend
    GET  /api/user-permissions/ (list)
    POST /api/user-permissions/ (create)
    GET  /api/user-permissions/<int:id>/ (retrieve)
    PUT  /api/user-permissions/<int:id>/ (update)
    PATCH /api/user-permissions/<int:id>/ (partial_update)
    DELETE /api/user-permissions/<int:id>/ (destroy)
    ModelViewSet gives a template for the basic CRUD 
    and custom behavior for the desired methods.
    """

    permission_classes = [IsAuthenticated]
    queryset = Permissions.objects.all()
    serializer_class = PermissionsSerializer

    