/*
 * @Date: 2026-05-21 16:33:31
 * @LastEditTime: 2026-09-05 16:41:16
 * @FilePath: \dark_back_vben\apps\admin\src\api\core\auth.ts
 * @Description: 
 */
import { baseRequestClient,requestClient} from '#/api/request';
export namespace AuthApi {
  /** 登录接口参数 */
  export interface LoginParams {
    pwd?: string;// 密码
    account?: string;// 账号
    answer?:number; // 验证码答案
    uuid?:string;// 验证码唯一标识
  }

  /** 登录接口返回值 */
  export interface LoginResult {
    accessToken: string;
  }

  export interface RefreshTokenResult {
    data: string;
    status: number;
  }
}

/**
 * 登录
 */
export async function loginApi(data: AuthApi.LoginParams) {
  console.log(data)
 /* data.answer = */
  return requestClient.post<AuthApi.LoginResult>('/admin/account/login',data);
   /* const result: AuthApi.LoginResult = { accessToken: 'your-hardcoded-token-here' };
   return result;*/
}

/**
 * 刷新accessToken
 */
export async function refreshTokenApi() {
  return baseRequestClient.post<AuthApi.RefreshTokenResult>('/auth/refresh', {
    withCredentials: true,
  });
}

/**
 * 退出登录
 */
export async function logoutApi() {
  return baseRequestClient.post('/auth/logout', {
    withCredentials: true,
  });
}

/**
 * 获取用户权限码
 */
export async function getAccessCodesApi() {
  return []
}
