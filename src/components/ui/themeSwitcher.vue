<template>
  <q-btn dense flat icon="contrast" @click="switchTheme">
    <q-tooltip :delay="500">Сменить тему</q-tooltip>
  </q-btn>
</template>

<script setup lang="ts">
import { useQuasar } from 'quasar';
//import { ref } from 'vue';

const $q = useQuasar();
function switchTheme() {
  $q.dark.set(!$q.dark.isActive);
}
</script>
<style scoped></style>
