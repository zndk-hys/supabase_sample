import { z } from "zod"

const loginFormSchema = z.object({
  email: z
    .string()
    .min(1, { message: "メールアドレスは必須です" })
    .pipe(
      z.email({ message: 'メールアドレスの形式が正しくありません' })
    ),

  password: z
    .string()
    .min(1, { message: "パスワードは必須です" }),
});

export default loginFormSchema;