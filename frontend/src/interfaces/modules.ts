export type AppModules = 
    'assays' | 
    'clients' | 
    'samples' | 
    'users';

export type Tabs =
    'Crear' |
    'Editar' |
    'Inactivar';

export interface ModulesTabs {
    module: AppModules;
    tabs: Tabs[];
}