/*
 * @Date: 2026-05-23 14:14:14
 * @LastEditTime: 2026-05-23 15:01:58
 * @FilePath: \dark_back_vben\apps\admin\src\router\routes\home\home.ts
 * @Description: 
 */
import type { RouteRecordRaw } from 'vue-router';

import { $t } from '#/locales';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:home',
      order: -1,
      title: $t('home.title'),
    },
    name: 'home',
    path: '/home',
    component: () => import('#/views/home/index.vue'),
    children: [ 
    ],
  },
];

export default routes;
