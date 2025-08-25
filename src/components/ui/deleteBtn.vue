<template>
  <q-btn
    class="col"
    flat
    dense
    icon="delete"
    color="negative"
    @click="
      () => {
        confirm = true;
      }
    "
  ></q-btn>

  <q-dialog v-model="confirm" persistent>
    <q-card>
      <q-card-section class="row items-center">
        <span class="q-ma-md text-h5">Вы хотите удалить пользователя "{{ name }}" ?</span>
      </q-card-section>

      <q-card-actions>
        <q-btn flat label="Отменить" color="primary" v-close-popup @click="emit('rejectHandler')" />
        <q-space></q-space>
        <q-btn
          dense
          label="Удалить"
          color="negative"
          v-close-popup
          @click="emit('confirmHandler')"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps(['name']);
const emit = defineEmits(['confirmHandler', 'rejectHandler']);
const confirm = ref(false);
</script>
<style scoped></style>
