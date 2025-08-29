import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import type { MenuTypesProp } from "@/types";
import React, { useRef } from "react";
import SharedModal from "../shared-modal";

interface MenuItem {
  name: string | React.ReactNode;
  handleClick: (id: string | null, fileName?: string, type?: string, path?: string) => void;
  icon?: React.ReactNode; // Optional icon property
}

interface CustomContentProps {
  trigger: React.ReactNode;
  menuItems: MenuItem[];
  openOnClick?: boolean; // Optional prop to allow opening on left-click
  Id?: string | null; // Optional prop to pass an ID
  fileName?: any;
  openModal?: MenuTypesProp;
  setOpenModal?: (e: MenuTypesProp) => void;
  type?: string;
  path?: string;
}

const CustomContent: React.FC<CustomContentProps> = ({
  trigger,
  menuItems,
  openOnClick = false,
  Id = null,
  fileName, // Default to null if not provided
  openModal,
  setOpenModal,
  type = "",
  path = "",
}) => {
  const triggerRef = useRef<HTMLDivElement | null>(null);

  const handleTriggerClick = (event: React.MouseEvent) => {
    if (openOnClick) {
      event.preventDefault(); // Prevent default left-click behavior
      const triggerElement = triggerRef.current;
      if (triggerElement) {
        const rect = triggerElement.getBoundingClientRect();
        const contextMenuEvent = new MouseEvent("contextmenu", {
          bubbles: true,
          clientX: rect.left,
          clientY: rect.bottom, // Position the menu at the bottom of the trigger
        });
        triggerElement.dispatchEvent(contextMenuEvent);
      }
    }
  };

  const handleMenuClick = (menuItem: MenuItem) => {
    menuItem.handleClick(Id, fileName, type, path);
  };

  return (
    <div>
      <ContextMenu>
        <ContextMenuTrigger
          ref={triggerRef}
          onClick={openOnClick ? handleTriggerClick : undefined}
        >
          {trigger}
        </ContextMenuTrigger>
        <ContextMenuContent>
          {menuItems.map((item, index) => (
            <ContextMenuItem
              key={index}
              onClick={() => handleMenuClick(item)}
              className={"cursor-pointer"}
            >
              {item.icon && (
                <span style={{ marginRight: "8px" }}>{item.icon}</span>
              )}
              {item.name}
            </ContextMenuItem>
          ))}
        </ContextMenuContent>
      </ContextMenu>
      <SharedModal
        openModal={
          openModal ?? {
            open: false,
            item: null,
            selectedId: null,
            fileName: undefined,
            type: "",
            path: null
          }
        }
        setOpenModal={setOpenModal}
      />
    </div>
  );
};

export default CustomContent;
