/*
 * @Date: 2026-05-21 16:33:31
 * @LastEditTime: 2026-05-23 14:58:54
 * @FilePath: \dark_back_vben\apps\admin\src\api\core\user.ts
 * @Description: 
 */
import type { UserInfo } from '@vben/types';


/**
 * 获取用户信息
 */
export async function getUserInfoApi() {
  const result: UserInfo = { desc: 'your-hardcoded-token-here',homePath:"/home",token:"",avatar:"",realName:"",userId:"",username:"" };
  return result;
  // return requestClient.get<UserInfo>('/user/info');
}
