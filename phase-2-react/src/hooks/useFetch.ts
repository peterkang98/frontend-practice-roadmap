import { useEffect, useState } from "react";

interface FetchState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

export function useFetch<T>(url: string) {
  const [fetchState, setFetchState] = useState<FetchState<T>>({ data: null, isLoading: false, error: null });

  useEffect(() => {
    const controller = new AbortController();

    setFetchState((prev) => ({ ...prev, isLoading: true }));

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`API 에러: ${res.status}`);
        }

        return res.json();
      })
      .then((data: T) => {
        setFetchState({ data, isLoading: false, error: null })
      })
      .catch((e: unknown)=> {
        // 취소된 요청은 그냥 무시
        if (e instanceof Error && e.name === "AbortError") {
          return;
        }

        const msg = e instanceof Error ? e.message : "알 수 없는 에러";
        setFetchState({ data: null, isLoading: false, error: msg })
      });

    return () => {
      controller.abort();
    };
  }, [url]);

  return fetchState;
}