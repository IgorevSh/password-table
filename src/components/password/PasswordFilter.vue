<template>
  <div class="filter-block">
    <q-card class="filter-block-card">
      <q-card-section class="q-mx-md">
        <div class="row justify-between full-width">
          <div class="row q-gutter-x-md q-gutter-y-sm">
            <div class="text-h6">{{ title }}</div>
            <theme-switcher />
          </div>
          <create-form color="primary" :rounded="true">
            <template v-slot:default> Создать <q-icon name="add" /> </template>
          </create-form>
          <!--          <q-btn rounded color="primary" size="md">Создать<q-icon name="add"/></q-btn>-->
        </div>
      </q-card-section>
      <q-card-section class="q-mx-md">
        <q-form class="row q-gutter-sm">
          <q-input
            label="Поиск"
            dense
            outlined
            class="col-lg-2 col-sm-3 col-xs-12 col-md-3"
            v-model="AS.filters.search"
            clearable
          >
            <template v-slot:append> <q-icon name="search" /></template>
          </q-input>
          <q-select
            label="Метки"
            multiple
            dense
            outlined
            option-label="text"
            class="col-lg-2 col-sm-3 col-xs-12 col-md-3"
            v-model="AS.filters.tags"
            :options="AS.accountsTagsOptions"
          >
            <template v-slot:selected>
              {{ tagsDisplay(AS.filters.tags) }}
            </template>
          </q-select>
          <q-space />
          <div class="col-lg-3 col-sm-3 col-xs-12 col-md-3">
            <div class="row q-gutter-x-xs justify-end">
              <DatePicker class="date-picker-filter"></DatePicker>
              <q-btn
                class="selected-btn"
                @click="AS.filters.show_selected = !AS.filters.show_selected"
                :color="AS.filters.show_selected ? 'amber-6' : ''"
                round
                flat
                icon="star"
                dense
                size="md"
              ></q-btn>
            </div>
          </div>
        </q-form>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup lang="ts">
import { useAccountsState } from 'stores/accounts';
import { defineProps } from 'vue';
import DatePicker from 'components/ui/datePicker.vue';
import CreateForm from 'components/ui/createForm.vue';
import ThemeSwitcher from 'components/ui/themeSwitcher.vue';
import { tagsDisplay } from 'src/shared/utils/tagsDisplay';
defineProps(['title']);
const AS = useAccountsState();
</script>

<style scoped>
.selected-btn{
  max-width: 40px;
}
.date-picker-filter{
 min-width: 190px
}
</style>
