<script lang="ts" setup>



import {
  WorkbenchHeader,
} from '@vben/common-ui';
import { preferences } from '@vben/preferences';
import { useUserStore } from '@vben/stores';


const userStore = useUserStore();


</script>

<template>
  <div class="p-5">
    <WorkbenchHeader
      :avatar="userStore.userInfo?.avatar || preferences.app.defaultAvatar"
    >
      <template #title>
        欢迎光临, {{ userStore.userInfo?.realName }}, 测试后台管理系统！
      </template>
    </WorkbenchHeader>
</div>
</template>
