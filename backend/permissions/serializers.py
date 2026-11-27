from rest_framework import serializers
from .models import Role, Permissions


class RoleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Role
        fields = '__all__'

    def to_internal_value(self, data):
        clean_data = data.copy()

        for key, value in clean_data.items():
            if isinstance(value, str):
                clean_data[key] = value.strip().upper()

        return super().to_internal_value(clean_data)

class PermissionsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Permissions
        fields = '__all__'

    def to_internal_value(self, data):
        clean_data = data.copy()

        for key, value in clean_data.items():
            if isinstance(value, str):
                clean_data[key] = value.strip().upper()

        return super().to_internal_value(clean_data)