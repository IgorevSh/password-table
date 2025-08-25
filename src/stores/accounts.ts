import { defineStore } from 'pinia';
import { useLocalStorage } from '@vueuse/core';
import type { User, Filters, Tags } from 'src/shared/types/models';
import { uidGenerator } from 'src/shared/utils/uidGenerator';

const defaultFilters: Filters = {
  search: '',
  tags: [],
  show_selected: false,
  date_from: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toLocaleDateString(),
  date_to: new Date().toLocaleDateString(),
};

export const useAccountsState = defineStore('accountsList', {
  state: () => ({
    accountsList: useLocalStorage('accountsList', [] as User[]),
    filters: useLocalStorage('filters', defaultFilters),
    // selectedAccounts: useLocalStorage('selectedAccounts', [] as string[]),
  }),

  getters: {
    filteredList(state): User[] {
      return state.accountsList.filter((row) => {
        const searchFilter =
          !state.filters.search?.trim() ||
          row.name?.trim()?.toLowerCase().includes(state.filters.search?.toLowerCase()) ||
          row.login?.trim()?.toLowerCase().includes(state.filters.search?.toLowerCase());
        const tagsFilter =
          !state.filters.tags?.length ||
          row.tags?.some((item1) => state.filters.tags?.find((item2) => item2.text === item1.text));
        const selectedFilter =
          !state.filters.show_selected || (state.filters.show_selected && row.is_selected);

        // TODO: В идеале, я бы  использовал dayjs, но это пробный пример, так что терпимо (сильно не ругайте)
        const dateToCheck = new Date(
          row.created_at.split(' ')[0]?.split('.').reverse().join('-') || '',
        );
        const startDate = new Date(
          state.filters.date_from.split(' ')[0]?.split('.').reverse().join('-') || '',
        );
        const endDate = new Date(
          state.filters.date_to.split(' ')[0]?.split('.').reverse().join('-') || '',
        );
        const dateFilter = dateToCheck <= endDate && dateToCheck >= startDate;

        return searchFilter && tagsFilter && selectedFilter && dateFilter;
      });
    },
    accountsTagsOptions(): Tags[] {
      return [
        { text: 'Важный' },
        { text: 'Тест' },
        { text: 'Купил слона' },
        { text: 'Aдмин' },
        { text: 'Такой себе шутник' },
      ];
    },
  },

  actions: {
    createUser(acc: User) {
      const createDate = new Intl.DateTimeFormat('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
        .format(new Date())
        .replace(',', '');
      const newUser: User = Object.assign({ created_at: createDate, is_selected: false,uid: uidGenerator() }, acc);
      const checkCreated = this.accountsList.find(
        (account: User) => account.name.trim().toLowerCase() === newUser.name.trim().toLowerCase(),
      );
      if (checkCreated) {
        throw new Error('Юзер с таким именем уже существует');
      }
      this.accountsList.push(newUser);
    },
    removeUser(uid: string) {
      const userIndex = this.accountsList.findIndex(
        (account: User) => account.uid.trim().toLowerCase() === uid.trim().toLowerCase(),
      );
      if (userIndex > -1) {
        this.accountsList.splice(userIndex, 1);
      } else {
        throw new Error('Юзер отсутствует');
      }
    },
    patchUser(acc: User) {
      const userIndex = this.accountsList.findIndex(
        (account: User) => account.uid?.trim().toLowerCase() === acc?.uid.trim().toLowerCase(),
      );
      if (userIndex > -1) {
        Object.assign(this.accountsList[userIndex] || {}, acc);
      } else {
        throw new Error('Юзер отсутствует');
      }
    },
  },
});
