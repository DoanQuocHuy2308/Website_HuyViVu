import React, { useState, useRef } from "react";
import { usePathname } from "next/navigation";

export const useNavbar = () => {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [showDestinationsMenu, setShowDestinationsMenu] = useState(false);
  const hideMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const showMenu = () => {
    if (hideMenuTimeoutRef.current) {
      clearTimeout(hideMenuTimeoutRef.current);
      hideMenuTimeoutRef.current = null;
    }
    setShowDestinationsMenu(true);
  };

  const hideMenu = () => {
    hideMenuTimeoutRef.current = setTimeout(() => {
      setShowDestinationsMenu(false);
    }, 200);
  };

  const isActive = (path: string) =>
    pathname === path || pathname.startsWith(path + "/");

  return {
    pathname,
    visible,
    setVisible,
    showDestinationsMenu,
    setShowDestinationsMenu,
    showMenu,
    hideMenu,
    isActive,
  };
};
