<script setup lang="ts">
import { onLaunch } from '@dcloudio/uni-app'
import { initDB } from './utils/db'

onLaunch(() => {
  initDB()
})
</script>

<style>
page, view, text, button, input {
  box-sizing: border-box;
}

page {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: #f5f7fa;
}

text, view {
  min-width: 0;
  word-break: break-word;
}
</style>
