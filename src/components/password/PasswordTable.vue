<template>
  <div>
    <q-table
      class="accounts-table"
      :rows="AS.filteredList"
      :columns="columns as any"
      v-model:pagination="paginationConfig"
      hide-pagination
    >
      <template v-slot:top-right>
        <q-btn
          color="primary"
          icon-right="archive"
          label="Экспорт в csv"
          no-caps
          @click="exportFilteredTable"
        />
      </template>
      <template v-slot:body="props">
        <q-tr :props="props">
          <q-tooltip v-if="!!props.row.comments" :delay="500" class="comment-tooltip">
            Комментарий: <pre>{{ props.row.comments }}</pre>
          </q-tooltip>
          <q-td key="name" :props="props">
            {{ props.row.name }}
          </q-td>
          <q-td key="url" :props="props">
            {{ props.row.url }}
          </q-td>
          <q-td key="login" :props="props">
            {{ props.row.login }}
          </q-td>
          <q-td key="password" :props="props">
            <q-input
              class="password_block"
              dense
              :type="isPwdList[props.row.name] ? 'text' : 'password'"
              readonly
              :model-value="props.row.password"
            >
              <template v-slot:append>
                <div class="row q-gutter-x-xs">
                  <q-icon
                    @click="togglePass(props.row.name)"
                    :name="isPwdList[props.row.name] ? 'visibility_off' : 'visibility'"
                    class="cursor-pointer col"
                  />
                  <q-icon
                    @click="copyPassword(props.row.password)"
                    class="cursor-pointer col"
                    name="content_copy"
                    ><q-tooltip>Скопировать в буффер</q-tooltip></q-icon
                  >
                </div>
              </template>
            </q-input>
          </q-td>
          <q-td key="tags" class="tags-box" :props="props">
            <div class="row" v-if="props.row.tags?.length">
              <q-chip
                color="primary text-white"
                v-for="(tag, i) in props.row.tags"
                :key="tag.text + i + 'tag'"
                >{{ tag.text }}</q-chip
              >
            </div>
            <div class="row justify-center" v-else>
              <span class="text-center text-italic">Нет меток</span>
            </div>
          </q-td>
          <q-td key="comments" :props="props">
            {{ props.row.comments }}
          </q-td>
          <q-td key="created_at" :props="props">
            {{ props.row.created_at }}
          </q-td>
          <q-td key="actions" class="actions-box" :props="props">
            <CreateForm :selected-user="props.row" :flat="true" :dense="true" class="col"
              ><template v-slot:default> <q-icon name="edit"></q-icon></template
            ></CreateForm>
            <DeleteBtn
              class="col"
              :name="props.row.name"
              @confirm-handler="deleteItem(props.row.uid)"
            ></DeleteBtn>
            <q-btn
              @click="props.row.is_selected = !props.row.is_selected"
              :color="props.row.is_selected ? 'amber-6' : ''"
              class="col"
              flat
              dense
              icon="star"
            ></q-btn>
          </q-td>
        </q-tr>
      </template>
    </q-table>
    <div class="row justify-center q-mt-md">
      <q-pagination
        v-if="AS.filteredList?.length"
        direction-links
        boundary-numbers
        v-model="paginationConfig.page"
        :max-pages="5"
        color="grey-8"
        :max="pagesNumber"
        size="sm"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAccountsState } from 'stores/accounts';
import CreateForm from 'components/ui/createForm.vue';
import DeleteBtn from 'components/ui/deleteBtn.vue';
import { copyPass } from 'src/shared/utils/copyPass';
import { ref, computed } from 'vue';
import { exportTable } from 'src/shared/utils/importTable';
const AS = useAccountsState();
const columns = [
  {
    name: 'name',
    required: true,
    label: 'Название',
    field: 'name',
    align: 'left',
    sortable: true,
  },
  { name: 'url', label: 'URL', field: 'url' },
  { name: 'login', label: 'Логин', field: 'login' },
  { name: 'password', label: 'Пароль', align: 'right', field: 'password' },
  { name: 'tags', label: 'Метки', field: 'tags', align: 'center', },
  //{ name: 'comments', label: 'Комментарий', field: 'comments' },
  { name: 'created_at', label: 'Дата создания', field: 'created_at' },
  { name: 'actions', label: ' ', field: 'actions' },
];
const isPwdList = ref({} as { [key: string]: boolean });
const paginationConfig = ref({
  sortBy: 'desc',
  descending: false,
  page: 1,
  rowsPerPage: 5,
  // rowsNumber: xx if getting data from a server
});
const pagesNumber = computed(() =>
  Math.ceil(AS.filteredList.length / paginationConfig.value.rowsPerPage),
);
function togglePass(name: string) {
  isPwdList.value[name] = !isPwdList.value?.[name];
}
function copyPassword(pass: string) {
  copyPass(pass);
}
function deleteItem(name: string) {
  AS.removeUser(name);
}
function exportFilteredTable() {
  exportTable(columns, AS.filteredList);
}
</script>

<style lang="scss">
.comment-tooltip{
  font-size: 12px;
}
.body{
  &--light{
    .accounts-table{
      th:last-child,
      td:last-child {
        background-color: #fff !important;
      }
    }
  }
  &--dark{
    .accounts-table {
    th:last-child,
    td:last-child {
        background-color: #1d1d1d !important;
      }
    }
  }
}
.accounts-table {
.actions-box,.tags-box{
  width: 150px;
}
  th:last-child,
  td:last-child {
    position: sticky;
    right: 0;
    z-index: 1;
  }
  .password_block {
    min-width: 150px;
    margin-left: auto;
    max-width: 200px;

    input {
      text-align: right;
    }

    .q-field__control {
      &::after,
      &::before {
        display: none;
      }
    }
  }
}
</style>
