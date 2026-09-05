/*
 * @Date: 2026-05-22 17:59:36
 * @LastEditTime: 2026-09-05 15:43:07
 * @FilePath: \dark_back_vben\apps\admin\src\api\core\common.ts
 * @Description: 
 */
// baseRequestClient
import {  requestClient } from '#/api/request';
export namespace CommonApi {
/** 登录接口参数 */
  export interface mathCaptchaResult {
    ImageBase64?: string;
    uuid?: string;
  }
}

/**
 * @description: 获取数学验证码
 * @return {*}
 */
export async function GetMathCaptcha() {
   return requestClient.get<CommonApi.mathCaptchaResult>('/admin/common/math_captcha');
}
