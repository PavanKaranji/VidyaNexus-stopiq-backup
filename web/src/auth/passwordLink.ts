export function getPasswordLink(location: Pick<Location, 'hash' | 'search'> = window.location) {
  const fragment = new URLSearchParams(location.hash.replace(/^#/, ''));
  const query = new URLSearchParams(location.search);
  const setup = fragment.get('setupToken') || query.get('setupToken');
  const reset = fragment.get('resetToken') || query.get('resetToken');
  if (Boolean(setup) === Boolean(reset)) return null;
  return {token: (setup || reset)!, purpose: setup ? 'setup' as const : 'reset' as const};
}
