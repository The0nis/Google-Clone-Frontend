import React, { useEffect, useMemo, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import TextAlign from "@tiptap/extension-text-align";
import Color from "@tiptap/extension-color";
import FontFamily from "@tiptap/extension-font-family";
import FontSize from "@tiptap/extension-text-style";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Table from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableCell from "@tiptap/extension-table-cell";
import TableHeader from "@tiptap/extension-table-header";
import Collaboration from "@tiptap/extension-collaboration";
// import CollaborationCursor from "@tiptap/extension-collaboration-cursor";
import { WebsocketProvider } from "y-websocket";
import Highlight from "@tiptap/extension-highlight";
import * as Y from "yjs";
import * as XLSX from "xlsx";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Type,
  Link2,
  Image as ImageIcon,
  Table as TableIcon,
  Text,
} from "lucide-react";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import * as mammoth from "mammoth";
import { getDocumentType } from "@/constants";

interface User {
  id: string;
  name: string;
  color: string;
  role: "Editor" | "Viewer";
}

interface CollaborativeEditorWithMenuProps {
  docId: string;
  user: User;
  wsUrl: string;
}
const CollaborativeEditorWithMenu: React.FC<
  CollaborativeEditorWithMenuProps
> = ({ docId, user, wsUrl }) => {
  const ydoc = useMemo(() => new Y.Doc(), []);
  const provider = useMemo(
    () => new WebsocketProvider(wsUrl, docId, ydoc),
    [docId, wsUrl, ydoc],
  );
  // Correctly initialize the XML fragment
  const yXmlFragment = useMemo(
    () => ydoc.get("prosemirror", Y.XmlFragment),
    [ydoc],
  );
  const [isLoaded, setIsLoaded] = useState(false);

  const [connectionStatus, setConnectionStatus] = useState<
    "connecting" | "connected" | "disconnected"
  >("connecting");
  const [isSynced, setIsSynced] = useState(false);

  console.log(isSynced);
  // Initialize Tiptap editor
  const editor = useEditor({
    editable: user.role === "Editor",
    extensions: [
      StarterKit,
      Highlight.configure({
        // Add highlight extension
        multicolor: true,
      }),
      Underline,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Color,
      FontFamily,
      FontSize,
      Link,
      Image,
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
      Collaboration.configure({ document: ydoc }),
      // CollaborationCursor.configure({
      //   provider,
      //   user: { name: user.name, color: user.color },
      // }),
    ],
    content: "<p>Loading document...</p>",
    autofocus: true,
    onUpdate: ({ editor }) => {
      // auto-save JSON to backend
      if (user.role === "Editor") {
        fetch(`/api/docs/${docId}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(editor.getJSON()),
        });
      }
    },
  });

  const loadDefaultDocument = async () => {
    try {
      // Load DOCX from public folder
      const response = await fetch("/test.docx");

      const contentType = getDocumentType(response);

      // Determine file type
      if (contentType.includes("wordprocessing")) {
        await handleDOCX(response);
      } else if (contentType.includes("spreadsheet")) {
        await handleXLSX(response);
      } else {
        throw new Error("Unsupported file format");
      }

      setIsLoaded(true);
    } catch (error) {
      console.error("Error loading default document:", error);
      // Fallback to simple default content
      editor?.commands.setContent("<p>New collaborative document</p>");
    }
  };

  // DOCX handler
  const handleDOCX = async (response: Response) => {
    const arrayBuffer = await response.arrayBuffer();
    const result = await mammoth.convertToHtml({ arrayBuffer });
    editor?.commands.setContent(result.value);
  };

  // XLSX handler
  const handleXLSX = async (response: Response) => {
    const arrayBuffer = await response.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, { type: "array" });
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const html = XLSX.utils.sheet_to_html(worksheet);

    // Clean up spreadsheet HTML
    const cleanedHTML = html
      .replace(/<table/g, '<table class="sheetjs-table"')
      .replace(/<th/g, '<th style="background-color: var(--muted)"');

    editor?.commands.setContent(cleanedHTML);
  };

  useEffect(() => {
    provider.connect();

    const handleStatus = (event: {
      status: "connected" | "disconnected" | "connecting";
    }) => {
      setConnectionStatus(event.status);
      if (event.status === "connecting") {
        // Try to load local content when disconnected
        loadDefaultDocument();
      }
    };

    const handleSync = (isSynced: boolean) => {
      setIsSynced(isSynced);
      // Load default content if document is empty
      if (isSynced && yXmlFragment.length === 0 && user.role === "Editor") {
        // Initialize with default content if empty
        editor?.commands.setContent(
          "<p>Start collaborating on your document!</p>",
        );
      }
    };

    provider.on("status", handleStatus);
    provider.on("sync", handleSync);

    return () => {
      provider.off("status", handleStatus);
      provider.off("sync", handleSync);
      provider.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps,
  }, [provider]);

  const isEditor = user.role === "Editor";

  // Toolbar buttons disabled for viewers
  const ToolbarButton: React.FC<{
    icon: React.ReactNode;
    action: () => void;
    isActive: boolean;
  }> = ({ icon, action, isActive }) => (
    <Button
      variant={isActive ? "default" : "outline"}
      size={"sm"}
      disabled={!isEditor}
      onClick={() => isEditor && action()}
      className={"mr-1"}
    >
      {icon}
    </Button>
  );

  useEffect(() => {
    if (editor && isLoaded) {
      editor.commands.focus();
    }
  }, [editor, isLoaded]);

  return (
    <div className={"w-full h-full flex flex-col"}>
      {/* Connection status indicator */}
      {connectionStatus === "disconnected" && (
        <div className={"bg-yellow-100 text-[#111] p-2 text-center"}>
          {"Connection lost. Working in offline mode."}
        </div>
      )}
      {connectionStatus === "connecting" && (
        <div className={"bg-blue-100 p-2 text-center text-[#111]"}>
          <p>{"Connecting to the document..."}</p>
        </div>
      )}
      {/* Menubar */}
      <div className={"flex items-center flex-wrap bg-foreground p-2 border-b"}>
        {/* Font family dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              size={"sm"}
              className={"mr-2"}
              disabled={!isEditor}
              variant={"outline"}
            >
              <Type className={"w-4 h-4 mr-1"} /> {"Font\r"}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {["Arial", "Georgia", "Helvetica", "Times New Roman"].map(
              (font) => (
                <DropdownMenuItem
                  key={font}
                  onClick={() =>
                    editor?.chain().focus().setFontFamily(font).run()
                  }
                >
                  {font}
                </DropdownMenuItem>
              ),
            )}
          </DropdownMenuContent>
        </DropdownMenu>
        {/* Font size */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              size={"sm"}
              className={"mr-2"}
              disabled={!isEditor}
              variant={"outline"}
            >
              <Text className={"w-4 h-4 mr-1"} /> {"Size"}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {["12px", "14px", "16px", "18px", "24px", "32px"].map((size) => (
              <DropdownMenuItem
                key={size}
                // onClick={() => editor?.chain().focus()?.setFontSize(size).run()}
              >
                {size}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {/* Text formatting */}
        <ToolbarButton
          icon={<Bold />}
          action={() => editor?.chain().focus().toggleBold().run()}
          isActive={!!editor?.isActive("bold")}
        />
        <ToolbarButton
          icon={<Italic />}
          action={() => editor?.chain().focus().toggleItalic().run()}
          isActive={!!editor?.isActive("italic")}
        />
        <ToolbarButton
          icon={<UnderlineIcon />}
          action={() => editor?.chain().focus().toggleUnderline().run()}
          isActive={!!editor?.isActive("underline")}
        />
        {/* Text color */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              size={"sm"}
              className={"mr-2"}
              disabled={!isEditor}
              variant={"outline"}
            >
              {"Color"}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {["#000000", "#FF0000", "#00FF00", "#0000FF"].map((color) => (
              <DropdownMenuItem
                key={color}
                onClick={() => editor?.chain().focus().setColor(color).run()}
              >
                <span
                  className={"inline-block w-4 h-4 mr-2 rounded-sm"}
                  style={{ backgroundColor: color }}
                />{" "}
                {color}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {/* Alignment */}
        <ToolbarButton
          icon={<AlignLeft />}
          action={() => editor?.chain().focus().setTextAlign("left").run()}
          isActive={!!editor?.isActive({ textAlign: "left" })}
        />
        <ToolbarButton
          icon={<AlignCenter />}
          action={() => editor?.chain().focus().setTextAlign("center").run()}
          isActive={!!editor?.isActive({ textAlign: "center" })}
        />
        <ToolbarButton
          icon={<AlignRight />}
          action={() => editor?.chain().focus().setTextAlign("right").run()}
          isActive={!!editor?.isActive({ textAlign: "right" })}
        />
        {/* Lists */}
        <ToolbarButton
          icon={<ListOrdered />}
          action={() => editor?.chain().focus().toggleOrderedList().run()}
          isActive={!!editor?.isActive("orderedList")}
        />
        <ToolbarButton
          icon={<List />}
          action={() => editor?.chain().focus().toggleBulletList().run()}
          isActive={!!editor?.isActive("bulletList")}
        />
        {/* Links, Images, Table */}
        <ToolbarButton
          icon={<Link2 />}
          action={() => {
            const url = prompt("Enter URL");
            if (url) editor?.chain().focus().setLink({ href: url }).run();
          }}
          isActive={!!editor?.isActive("link")}
        />
        <ToolbarButton
          icon={<ImageIcon />}
          action={() => {
            const src = prompt("Image URL");
            if (src) editor?.chain().focus().setImage({ src }).run();
          }}
          isActive={false}
        />
        <ToolbarButton
          icon={<TableIcon />}
          action={() =>
            editor
              ?.chain()
              ?.focus()
              ?.insertTable({ rows: 3, cols: 3, withHeaderRow: true })
              ?.run()
          }
          isActive={false}
        />
      </div>

      {/* Editor content */}
      <div
        className={"flex-1 overflow-auto p-4"}
        onClick={() => editor?.commands.focus()}
      >
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};

export default CollaborativeEditorWithMenu;
