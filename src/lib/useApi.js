import { useEffect, useState } from "react";
import { apiGet } from "./api";

export function useApi(path) {
  const [state, setState] = useState({ data: undefined, loading: true });

  useEffect(() => {
    let cancelled = false;
    setState({ data: undefined, loading: true });
    apiGet(path).then((data) => {
      if (!cancelled) setState({ data, loading: false });
    });
    return () => {
      cancelled = true;
    };
  }, [path]);

  return state;
}

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — Star Photography` : "Star Photography";
  }, [title]);
}
