import { FiCheck, FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import { twMerge } from "tailwind-merge";
import Button from "../Components/common/Button.tsx";
import { type FormEvent, useState } from "react";
import { type TodoType, useTodoStore } from "../stores/useTodoStore.ts";
import { useAuthStore } from "../stores/useAuthStore.ts";
import { useModalStore } from "../stores/useModalStore.ts";
import EditTodoForm from "../Components/todos/EditTodoForm.tsx";
import Tooltip from "../Components/common/Tooltip.tsx";

function TodoPage() {
  const [input, setInput] = useState("");
  const { todos, addTodo, toggleTodo, removeTodo } = useTodoStore();
  const { user } = useAuthStore();
  const { openModal } = useModalStore();

  const myTodos = todos.filter((item) => item.userId === user?.userId);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    //trim 문자열 양족끝 공백제거
    if (input.trim() === "") return;
    if (!user) return;
    addTodo(input.trim(), user?.userId);
    setInput("");
  };

  const handleEditClick = (todo: TodoType) => {
    openModal(
      "할 일 수정",
      <EditTodoForm initialValue={todo.text} id={todo.id} />,
    );
  };
  return (
    <>
      <div className={twMerge(["max-w-2xl", "mx-auto", "mt-10", "p-4"])}>
        <h1
          className={twMerge(
            ["mb-8"],
            ["text-3xl", "font-bold", "text-center", "text-primary-main"],
          )}
        >
          My Tasks
        </h1>
      </div>
      <form className={twMerge(["flex", "gap-2", "mb-8"])} onSubmit={onSubmit}>
        <input
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
          }}
          placeholder={"할 일을 입력하세요"}
          className={twMerge(
            ["flex-1", "p-3"],
            ["rounded-lg", "border", "border-divider", "bg-background-paper"],
            ["focus:border-primary-main", "focus:border-2", "outline-none"],
          )}
        />
        <Button
          variant={"primary"}
          className={twMerge("p-3", "py-6.5", "cursor-pointer")}
        >
          <FiPlus size={20} />{" "}
          <span className={twMerge("hidden", "sm:inline")}>Add</span>
        </Button>
      </form>
      <div className={"space-y-3"}>
        {todos.length === 0 && (
          <p
            className={twMerge(["mt-10", "text-center", "text-text-disabled"])}
          >
            할 일이 없습니다. 새로 추가해보세요
          </p>
        )}
        {myTodos &&
          myTodos.map((item, index) => (
            <div
              key={index}
              className={twMerge(
                ["p-4", "bg-background-paper"],
                "flex",
                "justify-between",
                "items-center",
                ["border", "border-divider", "shadow-sm", "rounded-lg"],
                item.completed && "opacity-60",
              )}
            >
              <div
                className={twMerge(
                  "flex",
                  "items-center",
                  "gap-3",
                  "overflow-hidden",
                )}
              >
                <button
                  onClick={() => toggleTodo(item.id)}
                  className={twMerge(
                    ["w-6", "h-6"],
                    ["flex", "justify-center", "items-center"],
                    ["border-2", "rounded-full"],
                    ["cursor-pointer"],
                    item.completed
                      ? [
                          "bg-success-main",
                          "border-success-dark",
                          "text-success-contrastText",
                        ]
                      : ["border-divider", "hover:border-primary-main"],
                  )}
                >
                  {item.completed && <FiCheck size={14} />}
                </button>
                <span
                  className={twMerge(
                    "text-lg",
                    "truncate",
                    "flex-1",
                    item.completed && ["line-through"],
                  )}
                >
                  {item.text}
                </span>
              </div>
              <div className={twMerge("flex", "items-center", "gap-3")}>
                <Tooltip content={"수정하기"}>
                <button
                  onClick={() => handleEditClick(item)}
                  className={twMerge(
                    "text-text-disabled",
                    "hover:text-primary-main",
                    "transition-colors",
                    "duration-500",
                  )}
                >
                  <FiEdit2 size={18} />
                </button>
                </Tooltip>
                <Tooltip content={"삭제하기"} position={"bottom"}>
                  <button
                    onClick={() => removeTodo(item.id)}
                    className={twMerge(
                      "text-text-disabled",
                      "hover:text-error-main",
                      "transition-colors duration-200",
                      "cursor-pointer",
                    )}
                  >
                    <FiTrash2 size={18} />
                  </button>
                </Tooltip>
              </div>
            </div>
          ))}
      </div>
    </>
  );
}

export default TodoPage;
