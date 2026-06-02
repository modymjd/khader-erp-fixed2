// 后台 Session Store
// 使用方法: import { useAdminSession } from '@/tools/BackendSession';
import { createPersistStore } from './storeFactory';

export type BackendUserRole = 'ADMIN' | 'SALES_MANAGER' | 'INVENTORY_MANAGER' | 'HR_MANAGER';
//backenduse, 管理后台用户登录session
export class AdminSession{ 
    token: string;
    user_id: string;
    username: string;
    role: BackendUserRole;
    language: 'ar' | 'en';
    constructor() { 
        this.token='';
        this.user_id='';
        this.username='';
        this.role='ADMIN';
        this.language='ar';
    }
}

export const useAdminSession = createPersistStore<AdminSession>('AdminSession', { token: '', user_id: '', username: '', role: 'ADMIN', language: 'ar' });
