export type UserRoles =
    'ASSISTANT' |
    'AUXILIARY' |
    'LABORATORY ANALYST' |
    'QUALITY ANALYST' |
    'LABORATORY COORDINATOR' |
    'QUALITY CHIEF' |
    'DIRECTOR' |
    'ADMINISTRATOR';
    
export type AppModules = 
    'assays' | 
    'clients' | 
    'samples' | 
    'users';

export type ModuleTabs =
    'view' |
    'create' |
    'edit' |
    'inactivate';

export interface PermissionMatrix {
    module: AppModules;
    tabs: ModuleTabs[];
    roles: UserRoles[];
}