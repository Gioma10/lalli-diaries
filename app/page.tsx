"use client";

import { DiaryEditor, DiaryPage } from "@/components/DiaryEditor";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";



export default function Home() {
  const [notes, setNotes] = useState<DiaryPage[]>([]);

  return (
    <div className="flex justify-center flex-col  items-center flex-1">
      <h1 className="text-7xl uppercase mb-10">Lalli Daries</h1>

      <div className="flex gap-10 ">
      {/* Notes list  */}
        <div className="flex flex-col border rounded-2xl px-5 py-3">
          {notes.map((item) => {
            return <span key={item.id}>{item.title}</span>;
          })}

          {notes.length === 0 && <span>Non c'è nenti</span>}
        </div>

        {/* Diary editor  */}
        <DiaryEditor setNotes={setNotes} />
      </div>
    </div>
  );
}
