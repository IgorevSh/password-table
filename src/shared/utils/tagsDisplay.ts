import type { Tags } from 'src/shared/types/models';

export function tagsDisplay(tags: Tags[]) {
  const tagsFiltered = tags.map((tag) => tag.text);
  if (tags?.length <= 3 && tagsFiltered.join('')?.length <= 20) {
    return tagsFiltered.join(', ');
  } else {
    return tagsFiltered[0] + ` и еще ${tags.length - 1} метки`;
  }
}
