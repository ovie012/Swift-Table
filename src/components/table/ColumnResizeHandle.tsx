/**
 * ColumnResizeHandle component.
 * Renders a draggable handle on the right edge of each column header.
 * Updates column width in the Zustand store on drag.
 */

import React, { useCallback, useRef } from "react";

interface ColumnResizeHandleProps {
  columnId: string;
  currentWidth: number;
  minWidth: number;
  onResize: (columnId: string, width: number) => void;
}

const ColumnResizeHandle: React.FC<ColumnResizeHandleProps> = React.memo(
  ({ columnId, currentWidth, minWidth, onResize }) => {
    const startXRef = useRef(0);
    const startWidthRef = useRef(0);

    const handleMouseMove = useCallback(
      (e: MouseEvent) => {
        const delta = e.clientX - startXRef.current;
        const newWidth = Math.max(minWidth, startWidthRef.current + delta);
        onResize(columnId, newWidth);
      },
      [columnId, minWidth, onResize]
    );

    const handleMouseUp = useCallback(() => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    }, [handleMouseMove]);

    const handleMouseDown = useCallback(
      (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        startXRef.current = e.clientX;
        startWidthRef.current = currentWidth;
        document.body.style.cursor = "col-resize";
        document.body.style.userSelect = "none";
        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
      },
      [currentWidth, handleMouseMove, handleMouseUp]
    );

    return (
      <div
        role="separator"
        aria-orientation="vertical"
        tabIndex={-1}
        onMouseDown={handleMouseDown}
        className="absolute right-0 top-0 bottom-0 w-1 cursor-col-resize
          hover:bg-table-resize active:bg-table-resize-active
          transition-colors duration-150 z-10"
      />
    );
  }
);

ColumnResizeHandle.displayName = "ColumnResizeHandle";

export default ColumnResizeHandle;
