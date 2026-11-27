# simple mock matrix, adjustments must be made in the future
DEFAULT_PERMISSION_MATRIX = {
    'ASSISTANT': {
        'clients': ['view', 'create', 'edit'],
        'samples': ['view', 'create'],
    },
    'AUXILIARY': {
        'assays': ['view'],
        'clients': ['view'],
        'samples': ['view'],
        'users': ['view'],
    },
    'LABORATORY ANALYST': {
        'assays': ['view', 'create'],
        'clients': ['view', 'create'],
        'samples': ['view', 'create'],
    },
    'QUALITY ANALYST': {
        'assays': ['view'],
        'clients': ['view'],
        'samples': ['view'],
        'users': ['view'],
    },
    'LABORATORY COORDINATOR': {
        'assays': ['view', 'create', 'edit'],
        'clients': ['view', 'create', 'edit'],
        'samples': ['view', 'create', 'edit'],
        'users': ['view'],
    },
    'QUALITY CHIEF': {
        'assays': ['view', 'edit'],
        'clients': ['view', 'edit'],
        'samples': ['view', 'edit'],
        'users': ['view', 'edit'],
    },
    'DIRECTOR': {
        'assays': ['view', 'edit', 'inactivate'],
        'clients': ['view', 'edit', 'inactivate'],
        'samples': ['view', 'edit', 'inactivate'],
        'users': ['view', 'create', 'edit', 'inactivate'],
    },
    'ADMINISTRATOR': {
        'assays': ['view', 'create', 'edit', 'inactivate'],
        'clients': ['view', 'create', 'edit', 'inactivate'],
        'samples': ['view', 'create', 'edit', 'inactivate'],
        'users': ['view', 'create', 'edit', 'inactivate'],
    },
}