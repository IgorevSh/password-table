export function urlValidation(url: string): boolean {
  const urlRegex = /^(https?|ftp):\/\/([^\s/$.?#]+\.[^\s/$.?#]+)([^\s]*)$/;
  return urlRegex.test(url);
}
