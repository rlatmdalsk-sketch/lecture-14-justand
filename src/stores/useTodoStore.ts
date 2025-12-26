import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface TodoType {
  id: string;
  text: string;
  completed: boolean;
  userId: string;
}

interface TodoStore {
  todos: TodoType[];
  /*toDo 추가 기능*/
  //실행하는 쪽에서 text string을 받아서 todos객체에 저장
  addTodo: (text: string, userId: string) => void;

  /*todo 컴플리트 시키는 기능*/
  //실행하는쪽에서 id string을 받아서 todo의 내용을 업데이트
  toggleTodo: (id: string) => void;

  updateTodo: (id: string, text: string) => void;


  /*toDo삭제 기능*/
  //실행하는쪽에서 id string을 받아서 todo를 삭제(제외한 나머지 array를 만들어서 덮어쓰기)
  removeTodo: (id: string) => void;
}

export const useTodoStore = create<TodoStore>()(
  persist(
    (set) => ({
      todos: [],
      addTodo: (text , userId) =>
        set((state) => ({
          todos: [
            ...state.todos,
            {
              id: crypto.randomUUID(),
              text: text,
              completed: false,
              userId: userId,
            },
          ],
        })),
      toggleTodo: (id: string) =>
        set((state) => ({
          todos: state.todos.map((item) =>
            item.id === id ? { ...item, completed: !item.completed } : item,
          ),
        })),
      updateTodo: (id: string, text: string) => set(state => ({
        todos: state.todos.map(item => item.id === id ? { ...item, text:text} : item)
      })),
      removeTodo: (id: string) =>
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        })),
    }),
    { name: "todo-storage" },
  ),
);
