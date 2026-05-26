<template>
  <div class="scroll-y">
    <div class="font-bold mb-20px">mock使用示例</div>
    <el-button type="primary" @click="listReq">点击发送mock请求</el-button>
  </div>
</template>

<script setup lang="ts">
import axiosReq from '@/utils/axios-req'
const listReq = () => {
  axiosReq({
    url: '/mock/login',
    method: 'post'
  }).then((res) => {
    elMessage(res)
  })
}
</script>

<style scoped lang="scss"></style>
