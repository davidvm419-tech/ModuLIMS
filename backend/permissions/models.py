from django.db import models

# Create your models here.
LABORATORY_ROLES = [
    ('ASSISTANT', 'Asistente técnico'),
    ('AUXILIARY', 'Auxiliar'),
    ('LABORATORY ANALYST', 'Analista de Laboratorio'),
    ('QUALITY ANALYST', 'Analista de Calidad'),
    ('LABORATORY COORDINATOR', 'Coordinador de Laboratorio'),
    ('QUALITY CHIEF', 'Jefe de Calidad'),
    ('DIRECTOR', 'Director de Laboratorio'),
    ('ADMINISTRATOR', 'Administrador de Sistema'),
]

class Role(models.Model):
    role = models.CharField('Rol', choices=LABORATORY_ROLES, max_length=100)
    description = models.CharField('Descripción', max_length=200)
    is_active = models.BooleanField(default=True) 

    class Meta:
        verbose_name = 'Rol'
        verbose_name_plural = 'Roles'

    def __str__(self):
        return f"{self.get_role_display()}"

class Permissions(models.Model):
    module = models.CharField('Modulo', max_length=50)
    action =  models.CharField('Acciones', max_length=50)
    role = models.ManyToManyField(Role,related_name='Permissions')

    class Meta:
        unique_together = ('module', 'action')
        verbose_name = 'Permiso'
        verbose_name_plural = 'Permisos'

    def __str__(self):
        return f"{self.module}:{self.action}"