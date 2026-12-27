<template>
  <div class="stream-page">
    <Selecter :is-stream="true" />
  </div>
</template>

<style scoped>
/* Preserve the original OBS layout and browser-default control styling. */
.stream-page {
  padding: 8px;
  color: black;
  font-family: 'Times New Roman', serif;
  font-size: 16px;
  line-height: normal;
}
</style>
