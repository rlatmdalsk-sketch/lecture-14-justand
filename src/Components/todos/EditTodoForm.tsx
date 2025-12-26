import { type FormEvent, useState } from "react";
import { twMerge } from "tailwind-merge";
import Input from "../common/input";
import Button from "../common/Button.tsx";
import { useModalStore } from "../../stores/useModalStore.ts";
import { useTodoStore } from "../../stores/useTodoStore.ts";

type EditTodoFormProps = {
    initialValue: string;
    id: string;
};

function EditTodoForm({ initialValue, id }: EditTodoFormProps) {
    const [text, setText] = useState(initialValue);
    const { closeModal } = useModalStore();
    const { updateTodo } = useTodoStore();

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        updateTodo(id, text);
        closeModal();
    };

    return (
        <form
            className={twMerge("flex", "flex-col", "gap-4")}
            onSubmit={onSubmit}
        >
            <Input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="할 일을 수정하세요"
                autoFocus
            />

            <div className={twMerge("flex", "justify-end", "gap-2")}>
                <Button type="button" variant="outlined" onClick={closeModal}>
                    취소
                </Button>
                <Button type="submit" variant="primary">
                    저장
                </Button>
            </div>
        </form>
    );
}

export default EditTodoForm;