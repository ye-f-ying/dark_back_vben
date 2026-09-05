<!--
 * @Date: 2026-05-21 16:33:31
 * @LastEditTime: 2026-09-05 16:58:38
 * @FilePath: \dark_back_vben\apps\admin\src\views\_core\authentication\login.vue
 * @Description: 
-->
<script lang="ts" setup>
import type { VbenFormSchema } from '@vben/common-ui';

import { computed,markRaw, ref  } from 'vue';

import { AuthenticationLogin, z } from '@vben/common-ui';
import { $t } from '@vben/locales';

import { $t as $appT } from '#/locales';
import { useAuthStore } from '#/store';

import ImageCaptcha from '../../components/image_captcha.vue';

defineOptions({ name: 'Login' });

const authStore = useAuthStore();
const loginRef = ref<InstanceType<typeof AuthenticationLogin>>();
const captchaUUId = ref<string>('');

const formSchema = computed((): VbenFormSchema[] => {
  return [

    {
      component: 'VbenInput',
      componentProps: {
        placeholder: $t('authentication.usernameTip'),
      },
      fieldName: 'account',
      label: $t('authentication.username'),
      rules: z.string().min(1, { message: $t('authentication.usernameTip') }),
    },
    {
      component: 'VbenInputPassword',
      componentProps: {
        placeholder: $t('authentication.password'),
      },
      fieldName: 'pwd',
      label: $t('authentication.password'),
      rules: z.string().min(1, { message: $t('authentication.passwordTip') }),
    },
    {
      fieldName: 'answer',
      label: '验证码',
      component: markRaw(ImageCaptcha),  // 与注册名一致
      rules: z.string().min(1, { message: $appT('components.image_captcha.placeholderTip') }),
      valueFormat:(value: string) => {
        const n = Number(value);
        return Number.isNaN(n) ? 0 : Math.trunc(n);
      },
      componentProps: {
        placeholder: $appT('components.image_captcha.placeholder'),
        onUuidChange: (uuid: string) => {
          captchaUUId.value = uuid;
        },
      },
    },
    {
      fieldName: 'uuid',   // 隐藏字段存 uuid
      component: 'VbenInput',     // 或直接不显示的字段，也可 component: 'Input' + hidden
      componentProps: { type: 'hidden' },
      dependencies: { show: () => false, triggerFields: ['captchaUuid'] },
    }

  ];
});

function handleSubmit(values: Record<string, any>) {
  return authStore.authLogin({
    ...values,
    uuid: captchaUUId.value,
    // 或者按你后端字段名来，比如 uuid / verifyCodeId
  }).catch(() => {
    const formApi = loginRef.value?.getFormApi?.();
    const raw: any = formApi?.getFieldComponentRef('answer');
    const inst = raw?.value ?? raw;   // 防某些版本包了一层 ref
    if (typeof inst?.refresh === 'function') {
      inst.refresh();
    } else {
      console.warn('ImageCaptcha组件异常');
    }
  });
}
</script>

<template>
  <AuthenticationLogin
    ref="loginRef"
    :form-schema="formSchema"
    :loading="authStore.loginLoading"
    @submit="handleSubmit"
  />
</template>
