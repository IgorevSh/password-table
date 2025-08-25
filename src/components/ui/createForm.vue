<template>
  <q-btn
    @click="show = true"
    :rounded="rounded"
    :flat="flat"
    :dense="dense"
    :color="color"
    :size="size"
  >
    <slot />
  </q-btn>
  <q-dialog v-model="show" @before-show="syncData" persistent>
    <div class="create-form-wrapper row full-width">
      <q-card class="col"
        ><q-card-section
           class="row create-form-header"><div class="text-h5 col">
            {{ currentUser.created_at ? 'Редактировать' : 'Создать' }} аккаунт
          </div>
          <div v-if="currentUser.created_at" class="text-subtitle2 text-grey-8 col text-right">
            Cоздан: {{ currentUser.created_at }}
          </div></q-card-section
        >
        <span class="q-pa-md">* - поля, обязательные к заполнению</span>
        <q-card-section>
          <q-form
            ref="myForm"
            @submit="upsertUser"
            class="col q-gutter-y-md"
            :autofocus="false"
            :noErrorFocus="true"
            :noResetFocus="true"
          >
            <div class="row justify-around q-gutter-x-sm">
              <q-input
                class="col-md-5 col-sm-11 col-xs-11"
                v-model="currentUser.name"
                maxlength="50"
                lazy-rules
                :rules="[
                  notEmptyField,
                  (val) => val.length >= 10 || 'Название должно иметь от 10 до 50 символов',
                ]"
                label="Название *"
                stack-label
              >
              </q-input>
              <q-input
                class="col-md-5 col-sm-11 col-xs-11"
                v-model="currentUser.url"
                label="Ссылка"
                lazy-rules
                :rules="[(val) => !val || urlValidation(val) || 'Неккоректная ссылка']"
                stack-label
              >
              </q-input>
            </div>
            <div class="row q-gutter-x-sm justify-around">
              <q-input
                class="col-md-5 col-sm-11 col-xs-11"
                maxlength="30"
                lazy-rules
                :rules="[
                  notEmptyField,
                  (val) => val.length >= 10 || 'Логин должен иметь от 10 до 30 символов',
                ]"
                v-model="currentUser.login"
                label="Логин *"
                stack-label
              >
              </q-input>
              <q-input
                class="col-md-5 col-sm-11 col-xs-11"
                v-model="currentUser.password"
                :type="isPwd ? 'password' : 'text'"
                lazy-rules
                :rules="[
                  notEmptyField,
                  (val) => val.length >= 10 || 'Пароль должен иметь от 10 до 20 символов',
                ]"
                label="Пароль *"
                maxlength="20"
                stack-label
              >
                <template v-slot:append>
                  <div class="row q-gutter-x-w">
                    <q-icon
                      :name="isPwd ? 'visibility_off' : 'visibility'"
                      class="cursor-pointer"
                      @click="isPwd = !isPwd"
                    />
                    <q-icon
                      @click="copyPass(currentUser.password)"
                      class="cursor-pointer"
                      name="content_copy"
                      ><q-tooltip>Скопировать в буффер</q-tooltip></q-icon
                    >
                    <q-icon @click="generatePass()" class="cursor-pointer" name="cached"
                      ><q-tooltip>Сгенерировать пароль</q-tooltip></q-icon
                    >
                  </div>
                </template>
              </q-input>
            </div>
            <div class="row q-gutter-x-sm justify-around">
              <q-select
                class="col-11"
                v-model="currentUser.tags"
                multiple
                option-label="text"
                :options="AS.accountsTagsOptions"
                label="Метки"
                stack-label
              >
              </q-select>
            </div>
            <div class="row q-gutter-x-sm justify-around">
              <q-input
                class="col-11 create-form-textarea"
                v-model="currentUser.comments"
                filled
                label="Комментарии"
                type="textarea"
              ></q-input>
            </div>
            <q-card-actions>
              <q-btn
                flat
                @click="
                  () => {
                    show = false;
                  }
                "
                >Назад</q-btn
              >
              <q-space></q-space>
              <q-btn color="primary" type="submit">{{
                selectedUser?.name ? 'Сохранить' : 'Создать'
              }}</q-btn></q-card-actions
            ></q-form
          >
        </q-card-section>
      </q-card>
    </div>
  </q-dialog>
</template>

<script setup lang="ts">
import { useAccountsState } from 'src/stores/accounts';
import { ref } from 'vue';
import type { User } from 'src/shared/types/models';
import { urlValidation } from 'src/shared/utils/validations/urlValidation';
import { copyPass } from 'src/shared/utils/copyPass';
import {useQuasar} from 'quasar';
import { generatePassword } from 'src/shared/utils/passGeneration';
const AS = useAccountsState();
const props = defineProps(['selectedUser', 'rounded', 'flat', 'dense', 'size', 'color']);
const $q =useQuasar()
const isPwd = ref(true);
const myForm = ref(null as { validate: () => void } | null);
const show = ref(false);
const currentUser = ref(Object.assign({},props.selectedUser||{}));
function syncData() {
  currentUser.value = Object.assign({},props.selectedUser||{});
}
function generatePass() {
  currentUser.value.password = generatePassword(12, true);
}
function notEmptyField(val: string) {
  return !!val?.trim() || 'Поле не должно быть пустым';
}
function createAccount(acc: User) {
  AS.createUser(acc);
}
function editAccount(acc: User) {
  AS.patchUser(acc);
}
function upsertUser() {
  if (myForm.value) {
    myForm.value.validate();
  }
  try {
    if (props.selectedUser?.name) {
      editAccount(currentUser.value);
    } else {
      createAccount(currentUser.value);
      $q.notify('Создан пользователь: '+currentUser.value.name)
    }
    show.value = false;
    currentUser.value = {};
  } catch (err) {
    if (err instanceof Error) {
      $q.notify({message:(err?.message),color:'negative'});
    }
  }
}
</script>

<style lang="scss" >
.create-form{
  &-header{
    align-items:center;
  }
  &-wrapper{
    max-width: 800px;
  }
  &-textarea{
    min-height: 200px;
    textarea {
      resize: none !important;
    }
  }
}
</style>
