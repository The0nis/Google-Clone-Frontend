import DashboardLayout from "@/components/layouts/dashboard/dashboard-layout";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { clearUser } from "@/features/auth/userSlice";
import {
  useDeleteAccountMutation,
  useUpdatePasswordMutation,
} from "@/features/user/user";
import { passwordFormSchema } from "@/lib/forms-schema";
import { ROUTES } from "@/routes";
import type { RootState } from "@/store";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import type { z } from "zod";

const Settings = () => {
  const dispatch = useDispatch();
  const [updatePassword, { isLoading, isSuccess, isError, error }] =
    useUpdatePasswordMutation();
  const [
    deleteAccount,
    {
      isLoading: loading,
      isSuccess: success,
      isError: isDeleteErro,
      error: deleteError,
    },
  ] = useDeleteAccountMutation();
  const form = useForm<z.infer<typeof passwordFormSchema>>({
    resolver: zodResolver(passwordFormSchema),
    defaultValues: {
      oldPassword: "",
      newPassword: "",
    },
  });

  const navigate = useNavigate();

  const user = useSelector((state: RootState) => state.user.user);

  // 2. Define a submit handler.
  const onSubmit = (data: any) => {
    updatePassword({
      oldPassword: data.oldPassword,
      newPassword: data.newPassword,
      username: user?.username ?? "",
    });
  };

  console.log("isLoading, isSuccess", isLoading, isSuccess);

  useEffect(() => {
    if (isSuccess) {
      toast.success("Password uUpdated Successful");
    }
  }, [isSuccess]);
  useEffect(() => {
    if (success) {
      toast.success("Account Deleted successfully");
      dispatch(clearUser());
      navigate(ROUTES.LOGIN);
    }
  }, [dispatch, navigate, success]);

  return (
    <DashboardLayout paths={[{ name: "Settings", path: ROUTES.SETTINGS }]}>
      <div className={"mt-4 w-full"}>
        <Tabs defaultValue={"account"} className={""}>
          <TabsList className={"grid w-full grid-cols-2"}>
            <TabsTrigger value={"account"}>{"Change Pasword"}</TabsTrigger>
            <TabsTrigger value={"password"}>{"Delete Account"}</TabsTrigger>
          </TabsList>
          <TabsContent value={"account"} className={"max-w-[400px]"}>
            <Card className={"border-0 bg-transparent"}>
              <CardHeader>
                <CardTitle>{"Account"}</CardTitle>
                <CardDescription>
                  {
                    "Make changes to your account here. Click save when you're done."
                  }
                </CardDescription>
              </CardHeader>
              <CardContent className={"space-y-2"}>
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
                      name={"oldPassword"}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel data-id={"oldPassword-label"}>
                            {"Current Password"}
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder={"Enter old Password"}
                              {...field}
                              className={"text-primary"}
                              type={"password"}
                              data-id={"old-password-input"}
                            />
                          </FormControl>
                          <FormDescription data-id={"old-password-description"}>
                            {"Enter former password."}
                          </FormDescription>
                          <FormMessage data-id={"old-password-message"} />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={"newPassword"}
                      render={({ field }) => (
                        <FormItem data-id={"new-password-field"}>
                          <FormLabel data-id={"new-password-label"}>
                            {"New Password"}
                          </FormLabel>
                          <FormControl data-id={"password-control"}>
                            <Input
                              placeholder={"Password"}
                              type={"password"}
                              {...field}
                              className={"text-primary"}
                              data-id={"new-password-input"}
                            />
                          </FormControl>
                          {isError && (
                            <FormDescription
                              className={"text-red-500"}
                              data-id={"email-error"}
                            >
                              {error &&
                              typeof error === "object" &&
                              "error" in error &&
                              typeof (error as { error: unknown }).error ===
                                "string"
                                ? (error as { error: string }).error
                                : "An error occurred. Please try again."}
                            </FormDescription>
                          )}
                          <FormMessage data-id={"new-message"} />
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
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value={"password"} className={"w-[400px]"}>
            <Card className={"border-0 bg-transparent"}>
              <CardHeader className={"flex flex-col gap-8"}>
                <CardTitle>{"Delete my account"}</CardTitle>
                <CardDescription>
                  {
                    "Are you sure you want to proceed with this request, this action cannot be reversed"
                  }
                </CardDescription>
              </CardHeader>

              <CardFooter
                className={"flex flex-col gap-2 justify-start items-start"}
              >
                <Button
                  loading={loading}
                  onClick={() => {
                    deleteAccount({
                      username: user?.username ?? "",
                    });
                  }}
                  variant={"destructive"}
                >
                  {"Delet My Account"}
                </Button>
                {isDeleteErro && (
                  <p className={"text-red-500"} data-id={"email-error"}>
                    {deleteError &&
                    typeof deleteError === "object" &&
                    "error" in deleteError
                      ? String((deleteError as { error: unknown }).error)
                      : "An error occurred. Please try again."}
                  </p>
                )}
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
