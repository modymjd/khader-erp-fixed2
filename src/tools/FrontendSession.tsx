// 前台 Session Store
// 使用方法: import { useUserSession } from '@/tools/FrontendSession';
import { createPersistStore } from './storeFactory';

export type FrontendUserRole = 'EMPLOYEE';
//frontenduse, 前台用户登录session
export class UserSession{ 
    token: string;
    user_id: string;
    username: string;
    role: FrontendUserRole;
    employee_id: string;
    language: 'ar' | 'en';
    constructor() { 
        this.token='';
        this.user_id='';
        this.username='';
        this.role='EMPLOYEE';
        this.employee_id='';
        this.language='ar';
    }
}

export const useUserSession = createPersistStore<UserSession>('UserSession', { token: '', user_id: '', username: '', role: 'EMPLOYEE', employee_id: '', language: 'ar' });
