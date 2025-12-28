import { useEffect } from "react";

/**
 * Custom hook to set document title
 * @param title - The title to set for the page
 */
export const useDocumentTitle = (title: string) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} - Huy Vi Vu Admin`;

    // Cleanup: restore previous title when component unmounts
    return () => {
      document.title = previousTitle;
    };
  }, [title]);
};
