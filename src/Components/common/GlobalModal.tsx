import { FiX } from "react-icons/fi";
import { useModalStore } from "../../stores/useModalStore.ts";
import { twMerge } from "tailwind-merge";

function GlobalModal() {
  const { isOpen, title, content, closeModal } = useModalStore();

   if (!isOpen) return null;

  return (
    <>
      {/* inset-0: top, right, bottom, left 모두 0 -> 부모의 상하좌우 모두 끝에 딱붙어서 꽉차게 만드는 역할 */}
      <div
        className={twMerge(
          ["fixed", "inset-0", "z-50", "p-4"],
          ["flex", "justify-center", "items-center"],
        )}
      >
        <div
          className={twMerge(
            "absolute",
            "inset-0",
            "bg-black/50",
            "backdrop-blur-xs",
          )}
          onClick={closeModal}
        />
        <div
          className={twMerge(
            "relative",
            "z-20",
            "w-full",
            "max-w-md",
            "rounded-xl",
            "shadow-2xl",
            "border",
            "border-divider",
            "bg-background-default",
          )}
        >
          <div
            className={twMerge(
              ["px-4", "py-4"],
              ["flex", "justify-between", "items-center"],
              ["border-b", "border-divider"],
            )}
          >
            <h3 className={twMerge("text-lg", "font-bold")}>{title}</h3>
            <button
              className={twMerge(
                "text-text-disabled",
                "hover:text-success-main",
              )}
              onClick={closeModal}
            >
              <FiX size={20} />
            </button>
          </div>
          <div className={"p-6"}>{content}</div>
        </div>
      </div>
    </>
  );
}

export default GlobalModal;
