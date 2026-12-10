"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const CODE = "jazz";

/** Если набрать на клавиатуре «jazz», откроется секретное меню. */
export function SecretCode() {
  const router = useRouter();

  useEffect(() => {
    let typed = "";
    function listen(event: KeyboardEvent) {
      const { target } = event;
      if (
        target instanceof Element &&
        target.closest("input, textarea, select")
      ) {
        return;
      }
      typed = (typed + event.key.toLowerCase()).slice(-CODE.length);
      if (typed === CODE) router.push("/secret");
    }
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, [router]);

  return null;
}
