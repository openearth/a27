<template>
  <div class="soilmoisture-plot-wrapper">
    <iframe
      v-if="url"
      class="soilmoisture-plot-frame"
      :class="{ 'soilmoisture-plot-frame--loading': loading }"
      title="Bodemvocht grafiek"
      :src="url"
      @load="loading = false"
    />
    <div
      v-if="url && loading"
      class="soilmoisture-plot-loading"
    >
      <v-progress-circular
        color="primary"
        indeterminate
      />
    </div>
    <div
      v-else-if="!url"
      class="soilmoisture-plot-empty"
    >
      Geen bodemvocht grafiek beschikbaar.
    </div>
  </div>
</template>

<script setup>
  import { ref, watch } from 'vue'

  const props = defineProps({
    url: {
      type: String,
      default: '',
    },
  })

  const loading = ref(false)

  watch(
    () => props.url,
    (url) => {
      loading.value = Boolean(url)
    },
    { immediate: true },
  )
</script>

<style scoped>
.soilmoisture-plot-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 0;
}

.soilmoisture-plot-frame {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
  background: #fff;
}

.soilmoisture-plot-frame--loading {
  visibility: hidden;
}

.soilmoisture-plot-loading {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.7);
  z-index: 1;
}

.soilmoisture-plot-empty {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #666;
  font-size: 14px;
}
</style>
