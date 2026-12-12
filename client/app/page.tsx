"use client";

import { useState } from "react";
import { DiaryEditor, type DiaryPage } from "@/components/DiaryEditor";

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
