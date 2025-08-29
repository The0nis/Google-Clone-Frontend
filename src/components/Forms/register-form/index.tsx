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
import { useRegisterMutation } from "@/features/auth/auth";
import { signUpformSchema } from "@/lib/forms-schema";
import { ROUTES } from "@/routes";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom"; // Updated for Vite + React
import { toast } from "sonner";
import type { z } from "zod";
import { Navigate } from "react-router-dom";

const RegisterForm = () => {
  const [
    register, // This is the mutation trigger
    { isLoading, isError, isSuccess, error }, // This is the destructured mutation result
  ] = useRegisterMutation();
  const navigate = useNavigate();

  const form = useForm<z.infer<typeof signUpformSchema>>({
    resolver: zodResolver(signUpformSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  // 2. Define a submit handler.
  const onSubmit = (data: any) => {
    register({
      username: data.username,
      password: data.password,
      email: data.email, // Include email in the request payload
    });
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Registration successful");
      setTimeout(() => {
        navigate(ROUTES.LOGIN);
      }, 500);
    }
  }, [isSuccess, navigate]);
  const token = sessionStorage.getItem("token");

  if (token) {
    // Redirect to the login page if the token is not available
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return (
    <Layout>
      <div
        className={"max-w-[35rem] w-full px-[5rem]"}
        data-id={"register-form"}
      >
        <Form {...form}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void (async () => {
                await form.handleSubmit(onSubmit)(e);
              })();
            }}
            className={"space-y-4 text-primary"}
            data-id={"register-form-element"}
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
              name={"email"}
              render={({ field }) => (
                <FormItem>
                  <FormLabel data-id={"email-label"}>{"Email"}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={"Enter email"}
                      {...field}
                      className={"text-primary"}
                      data-id={"email-input"}
                    />
                  </FormControl>
                  {isError && (
                    <FormDescription
                      className={"text-red-500"}
                      data-id={"email-error"}
                    >
                      {"error" in error
                        ? error.error
                        : "An error occurred. Please try again."}
                    </FormDescription>
                  )}
                  <FormMessage data-id={"email-message"} />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name={"password"}
              render={({ field }) => (
                <FormItem>
                  <FormLabel data-id={"password-label"}>{"Password"}</FormLabel>
                  <FormControl>
                    <Input
                      placeholder={"Password"}
                      type={"password"}
                      {...field}
                      className={"text-primary"}
                      data-id={"password-input"}
                    />
                  </FormControl>
                  <FormMessage data-id={"password-message"} />
                </FormItem>
              )}
            />
            <div className={"flex gap-3 items-end"}>
              <Button
                loading={isLoading}
                type={"submit"}
                className={
                  "rounded-md border border-1 rounded-sm shadow-md border-primary"
                }
                key={"submit"}
                variant={"outline"}
                data-id={"submit-button"}
              >
                {"Submit"}
              </Button>
            </div>
            <p className={"text-primary !no-wrap"} data-id={"sign-in-link"}>
              {"Already have an Account?"}{" "}
              <Link
                to={"/auth/login"} // Updated for Vite + React
                className={"text-primary font-bold hover:underline"}
                data-id={"sign-in-link-element"}
              >
                {"Sign in"}
              </Link>
            </p>
          </form>
        </Form>
      </div>
    </Layout>
  );
};

export default RegisterForm;
