import type { InputHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";
import type { UseFormRegisterReturn, FieldError } from "react-hook-form";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string; // stirng -> string 오타 수정
  registration?: Partial<UseFormRegisterReturn>;
  error?: FieldError; // FiledError -> FieldError 및 타입 수정
}

function Input({ label, registration, error, className, ...props }: InputProps) {
  return (
    <div>
      {label && (
        <label
          className={twMerge(
            "block text-sm font-medium mb-1 text-text-default"
          )}
        >
          {label}
        </label>
      )}
      <input
        // [수정 포인트 1] registration() 대신 {...registration}으로 객체를 풀어줍니다.
        {...registration}
        className={twMerge(
          "w-full p-2 border border-divider outline-none transition-all",
          "bg-background-default text-text-default",
          // [수정 포인트 2] error가 존재할 때 에러 테두리 표시
          error && "border-error-main",
          className
        )}
        {...props}
      />
      {/* [수정 포인트 3] 에러 메시지 출력 방식 변경 */}
      {error?.message && (
        <p className="text-xs text-error-main mt-1">
          {error.message}
        </p>
      )}
    </div>
  );
}

export default Input;