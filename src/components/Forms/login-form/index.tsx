import Layout from "@/components/layouts/auth/layout";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useSignInMutation } from "@/features/auth/auth";
import { loginFormSchema } from "@/lib/forms-schema";
import { ROUTES } from "@/routes";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import type { z } from "zod";

const LoginForm = () => {
  const [
    signIn, // This is the mutation trigger
    { isLoading, isError, isSuccess, error }, // This is the destructured mutation result
  ] = useSignInMutation();
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  // 2. Define a submit handler.
  const onSubmit = (data: any) => {
    signIn(data);
  };

  useEffect(() => {
    if (isSuccess) {
      // Save username to sessionStorage for later use
      if (form.getValues("username")) {
        sessionStorage.setItem("username", form.getValues("username"));
      }
      toast.success("Login Successful");
      setTimeout(() => {
        navigate(ROUTES.HOME);
      }, 500);
    }
  }, [isSuccess, navigate, form]);

  return (
    <Layout>
      <div className={"max-w-[35rem] w-full px-[5rem]"} data-id={"login-form"}>
        <Form {...form}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void form.handleSubmit(onSubmit)(e);
            }}
            className={"space-y-4 text-primary"}
            data-id={"login-form-element"}
          >
            <FormField
              control={form.control}
              name={"username"}
              render={({ field }) => (
                <FormItem>
                  <FormLabel data-id={"username-label"}>{"Username"}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={"Enter username"}
                      {...field}
                      className={"text-primary"}
                      data-id={"username-input"}
                    />
                  </FormControl>
                  <FormDescription data-id={"username-description"}>
                    {"This is your public display name."}
                  </FormDescription>
                  <FormMessage data-id={"username-message"} />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={"password"}
              render={({ field }) => (
                <FormItem data-id={"password-field"}>
                  <FormLabel data-id={"password-label"}>{"Password"}</FormLabel>
                  <FormControl data-id={"password-control"}>
                    <Input
                      placeholder={"Password"}
                      type={"password"}
                      {...field}
                      className={"text-primary"}
                      data-id={"login-password-input"}
                    />
                  </FormControl>
                  {isError && (
                    <FormDescription
                      className={"text-red-500"}
                      data-id={"email-error"}
                    >
                      {error && typeof error === "object" && "error" in error
                        ? String((error as { error: unknown }).error)
                        : "An error occurred. Please try again."}
                    </FormDescription>
                  )}
                  <FormMessage data-id={"password-message"} />
                </FormItem>
              )}
            />
            <div
              className={"flex gap-3 items-end"}
              data-id={"submit-button-container"}
            >
              <Button
                loading={isLoading}
                type={"submit"}
                className={
                  "rounded-md border border-1 rounded-sm shadow-md border-primary "
                }
                key={"submit"}
                variant={"outline"}
                data-id={"login-submit-button"}
              >
                {"Submit"}
              </Button>
            </div>
            <p
              className={"text-primary no-wrap"}
              data-id={"signup-link-container"}
            >
              {"Don't have an account?"}{" "}
              <Link
                to={"/auth/register"} // Updated for Vite + React
                className={"text-primary font-bold hover:underline"}
                data-id={"signup-link"}
              >
                {"Sign up"}
              </Link>
            </p>
            {/* <p
              className={"text-primary no-wrap"}
              data-id={"signup-link-container"}
            >
             
              {"Check public page?"}{" "}
              <Link
                to={ROUTES.PUBLIC} // Updated for Vite + React
                className={"text-primary font-bold hover:underline"}
                data-id={"public-link"}
              >
                {"Go to public page"}
              </Link>
            </p> */}
          </form>
        </Form>
      </div>
    </Layout>
  );
};

export default LoginForm;
