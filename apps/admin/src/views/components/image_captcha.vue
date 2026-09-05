<!--
 * @Date: 2026-05-22 15:01:27
 * @LastEditTime: 2026-09-05 16:47:11
 * @FilePath: \dark_back_vben\apps\admin\src\views\components\image_captcha.vue
 * @Description: 
-->
<!-- src/components/ImageCaptcha/index.vue -->
<script setup lang="ts">
import { ref } from 'vue';

import {Input } from 'antdv-next';

import { GetMathCaptcha } from '#/api';
import { $t  } from '#/locales';
interface Props {
  /** 验证码图片接口地址 */
  captchaApi?: string;
  /** 输入框占位文本 */
  placeholder?: string;
  /** 属性文本 */
  altText?:string;
  /** 图片标题 */
  imageTitle?:string;
}

const props = withDefaults(defineProps<Props>(), {
  captchaApi: '',
  placeholder: $t("components.image_captcha.placeholder"),
  altText:$t("components.image_captcha.alt_text"),
  imageTitle:$t("components.image_captcha.image_title"),
});

/** 新增：把 uuid 通过事件抛给父页面 */
const emit = defineEmits<{
  (e: 'uuidChange', uuid: string): void;
}>();
const modelValue = defineModel<string>({ default: '' });
/** 验证码图片地址（添加时间戳防止缓存） */
const captchaSrc = ref(`${props.captchaApi}`);

/** 刷新验证码 */
function refreshCaptcha() {
  GetCaptcha()
}


/** 输入处理 */
function handleInput(e: Event) {
  const target = e.target as HTMLInputElement;
  modelValue.value = target.value;
}

async function GetCaptcha(){ 
const  mathCaptcha  = await GetMathCaptcha();
  if(mathCaptcha.ImageBase64!=undefined){
    captchaSrc.value = mathCaptcha.ImageBase64
  }
  if(mathCaptcha.uuid!=undefined){
    emit('uuidChange', mathCaptcha.uuid);
  }
}
GetCaptcha()

defineExpose({
  refresh: refreshCaptcha,   // 或者叫 resume / refreshCaptcha
});
</script>

<template>
  <div class="w-full flex items-center border border-border rounded-md bg-background h-10 overflow-hidden">
    <Input 
      :value="modelValue"
      :placeholder="placeholder"
      class="flex-1 h-full border-none bg-transparent px-3 text-foreground placeholder:text-muted-foreground/50 focus-visible:outline-none"
      type="number"
      @input="handleInput"
    />
    <div class="h-6 w-px bg-border mx-1"></div>

    <a-tooltip :title="imageTitle">
      <img
        :src="captchaSrc"
        class="w-[120px] h-full cursor-pointer"
        @click="refreshCaptcha"
      />
    </a-tooltip>
  </div>
</template>


