/*
 * @Date: 2026-05-23 15:07:20
 * @LastEditTime: 2026-05-23 15:17:01
 * @FilePath: \dark_back_vben\apps\admin\src\router\routes\profile\profile.ts
 * @Description: 
 */
import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    name: 'Profile',
    path: '/profile',
    component: () => import('#/views/_core/profile/index.vue'),
    meta: {
      icon: 'lucide:user',
      hideInMenu: true,
      title: $t('profile.profile'),
    },
  },
];

export default routes;
