import { Notify } from 'quasar';

export function copyPass(pass: string) {
  navigator.clipboard
    .writeText(pass)
    .then(() => {
      Notify.create({ message: 'Скопировано', color: 'secondary' });
    })
    .catch(() => {
      Notify.create({ message: 'Ошибка копирования', color: 'negative' });
    });
}
