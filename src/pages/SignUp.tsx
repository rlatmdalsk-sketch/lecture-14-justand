import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { twMerge } from "tailwind-merge";
import Input from "../Components/common/input.tsx";
import Button from "../Components/common/Button.tsx";
import { useModalStore } from "../stores/useModalStore.ts";

type SignUpFormValues = {
  userId: string;
  email: string;
  name: string;
  password: string;
};

function SignUp() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<SignUpFormValues>();

  const { openModal, closeModal } = useModalStore();

  const onSubmit = (data: SignUpFormValues) => {
    //1.기존 유저정보를 가져옴
    const existingUsersJson = localStorage.getItem("mock_users");
    //localStorage의 value는 string으로 저장
    //api를 사용했던 것처럼 사용할때에는 .json(0을 통해 객체상태로 변환
    //저장할때에는 객체를 string으로 변환해서 저장
    const existingUsers: SignUpFormValues[] = existingUsersJson
      ?JSON.parse(existingUsersJson)
      : [];

    //2. 가져온 데이터와 지금 현재 입력된 정보를 비교해서 이미 존재하는 회원인지 확인
    const isDuplicate = existingUsers.some(
      user => user.email === data.email || user.userId === data.userId,
    )

    if(isDuplicate) {
      setError("root", {message:"이미 등록된 이메일 또는 아이디가 존재합니다."});
      return;
    }

    //3.데이터저장
    const newUsers = [...existingUsers, data];1
    localStorage.setItem("mock_users", JSON.stringify(newUsers));

    openModal(
      "회원가입 성공",
      <div className="flex flex-col gap-4 items-center">
        <p className="text-center py-2">
          회원가입이 완료되었습니다!<br />
          확인을 누르면 로그인 페이지로 이동합니다.
        </p>
        <Button
          fullWidth
          onClick={() => {
            closeModal(); // 모달 닫기
            navigate("/sign-in"); // 로그인 페이지로 이동
          }}
        >
          확인
        </Button>
      </div>
    );
  }

  return (
    <div
      className={twMerge(
        "flex flex-col justify-center items-center p-4 min-h-[calc(100dvh-4rem)]"
      )}
    >
      <div
        className={twMerge(
          "w-full max-w-md p-8 bg-background-paper border border-divider rounded-xl shadow-lg"
        )}
      >
        <h2 className="text-2xl font-bold text-center text-text-default mb-6">
          Sign Up
        </h2>


        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label={"ID"}
            registration={register("userId", { required: "아이디는 필수값." })}
            error={errors.userId}
            type={"text"}
            placeholder={"아이디 입력"}
          />
          <Input
            label={"이름"}
            registration={register("name", { required: "이름은 필수값." })}
            error={errors.name}
            type={"text"}
            placeholder={"이름 입력"}
          />
          <Input
            label={"Email"}
            registration={register("email", {
              required: "이메일은 필수값.",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "올바른 이메일 형식이 아닙니다.",
              },
            })}
            error={errors.email}
            type={"email"}
            placeholder={"이메일 입력"}
          />
          <Input
            label={"비밀번호"}
            registration={register("password", {
              required: "비밀번호는 필수값.",
              minLength: { value: 4, message: "비밀번호는 4자 이상이어야 합니다." },
            })}
            error={errors.password}
            type={"password"}
            placeholder={"비밀번호 입력"}
          />
          {errors.root && (
            <div className={twMerge(
              ["text-sm","text-center","text-error-main"]
            )}>
              {errors.root.message}
            </div>
          )}
          <Button fullWidth={true} >create Account</Button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;