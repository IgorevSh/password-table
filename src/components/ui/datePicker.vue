<template>
  <div>
    <q-field dense outlined>
      <template v-slot:control>
        <div class="self-center full-width no-outline" tabindex="0">
          {{ AS.filters.date_from + ' - ' + AS.filters.date_to }}
        </div>
      </template>
      <q-popup-proxy v-model="popupProxy" cover transition-show="scale" transition-hide="scale">
        <q-date
          lang="ru-RU"
          mask="DD.MM.YYYY"
          range
          :model-value="date_filter"
          @update:model-value="changeDate"
        >
        </q-date>
      </q-popup-proxy>
    </q-field>
  </div>
</template>
<script setup lang="ts">
import { useAccountsState } from 'stores/accounts';
import { ref } from 'vue';
import type { DateModel } from 'src/shared/types/models';

const AS = useAccountsState();

const date_filter = ref({ from: AS.filters.date_from, to: AS.filters.date_to } as DateModel);
const popupProxy = ref(false);
function changeDate(range: { from: string; to: string }) {
  if (!range?.from) {
    date_filter.value = null;
  } else {
    AS.filters.date_from = range.from;
    AS.filters.date_to = range.to;
    popupProxy.value = false;
  }
}
</script>
<style scoped></style>
