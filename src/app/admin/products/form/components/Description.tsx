"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";

const MDEditor = dynamic(() => import("@uiw/react-md-editor"), { ssr: false });

export default function Description() {
  const [value, setValue] = useState<string>("");

  return (
    <section className="flex flex-col gap-3 bg-white border p-4 rounded-xl">
      <h1 className="font-semibold text-gray-800">Description</h1>
      <MDEditor
        value={value}
        onChange={(newValue) => setValue(newValue || "")}
        height={400}
        preview="edit"
      />
    </section>
  );
}