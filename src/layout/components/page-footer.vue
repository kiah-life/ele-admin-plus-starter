<!-- 全局页脚 -->
<template>
  <ele-text
    type="placeholder"
    class="ele-footer"
    style="padding: 16px 0; text-align: center"
  >
    <el-space
      :size="24"
      style="--el-text-color-regular: var(--el-text-color-placeholder)"
    >
      <el-link :underline="false" href="https://eleadmin.com" target="_blank">
        官网
      </el-link>
      <el-link
        :underline="false"
        href="https://eleadmin.com/doc/eleadminplus/"
        target="_blank"
      >
        文档
      </el-link>
      <el-link
        :underline="false"
        href="https://eleadmin.com/goods/11"
        target="_blank"
      >
        授权
      </el-link>
    </el-space>
    <div style="margin-top: 8px">
      Copyright © 2025 武汉易云智科技有限公司
    </div>
  </ele-text>
</template>
