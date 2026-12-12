import { SubmitHandler, useForm } from "react-hook-form";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import type { Dispatch, SetStateAction } from "react";

export type DiaryPage = {
    id: string,
    title: string;
    body: string;
  };

export const DiaryEditor = ({setNotes}: {setNotes: Dispatch<SetStateAction<DiaryPage[]>>}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DiaryPage>({
    defaultValues: { title: "", body: "" },
  });

  const onSubmit: SubmitHandler<DiaryPage> = (data) => {
    const id = crypto.randomUUID();
    const { title, body } = data;
    setNotes((prevNotes) => [...prevNotes, { id, title, body }]);

    console.log(data);
  };

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
      <Input
        type="text"
        id="title"
        aria-invalid={errors.title ? "true" : "false"}
        {...register("title", { required: "Title is required" })}
      />
      {errors.title && <p role="alert">{errors.title.message}</p>}

      <Textarea
        rows={20}
        cols={100}
        className="border p-5 rounded-2xl focus:outline-none"
        placeholder="Avaja scrivi..."
      />
      <Button type="submit" variant="outline" className="border w-fit self-end">
        Salvami Maaatttriiiiii
      </Button>
    </form>
  );
};
