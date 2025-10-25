export function usePath(): string {
  return window.location.pathname;
}

export function useCreateQuery(id: string): string {
  const params = new URLSearchParams(window.location.search);
  params.set("modal", id);

  window.history.pushState(
    { modal: id },
    "",
    `${window.location.pathname}?${params}`
  );

  return params.toString();
}

export function useGetQueryParam(param: string): string | null {
  const params = new URLSearchParams(window.location.search);
  return params.get(param);
}
