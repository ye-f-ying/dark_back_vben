/*
 * @Date: 2026-05-21 16:33:32
 * @LastEditTime: 2026-05-23 15:48:21
 * @FilePath: \dark_back_vben\packages\constants\src\core.ts
 * @Description: 
 */
/**
 * @zh_CN 登录页面 url 地址
 */
export const LOGIN_PATH = '/auth/login';

export interface LanguageOption {
  label: string;
  value: 'en-US' | 'zh-CN';
}

/**
 * Supported languages
 */
export const SUPPORT_LANGUAGES: LanguageOption[] = [
  {
    label: '简体中文',
    value: 'zh-CN',
  },
  /* {
    label: 'English',
    value: 'en-US',
  },*/
];
