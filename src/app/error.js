"use client";

import ErrorMessage from "@/components/ErrorMessage";
import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div style={{textAlign: 'center', marginTop: '50px'}}>
      <ErrorMessage message={error.message} />
      <button onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}