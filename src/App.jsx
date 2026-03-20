import "./App.css";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const RegisterSchema = yup.object().shape({
  email: yup
    .required()
    .string("მხოლოდ სტრინგი")
    .max(8)
    .email()
    .matches(/[-!$%^&*()_+|~=`{}\[\]:";'<>?,.\/]/),
});

function App() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ resolver: yupResolver(RegisterSchema) });

  const submit = (data) => {
    console.log(data);
  };

  return (
    <>
      <form onSubmit={handleSubmit(submit)}>
        <input
          type="text"
          name="name"
          {...register("name", {
            required: { message: "ეს ველი სავალდებულოა", value: true },
            pattern: {
              message: "ეს ველი უნდა შეიცვადეს მხოლოს ასოებს",
              value: /^[a-zA-Z]+$/,
            },
          })}
        />
        <input type="email" name="email" {...register("email")} />
        <input type="password" name="password" {...register("password")} />
        <button type="submit">Submit</button>
      </form>
    </>
  );
}

export default App;
