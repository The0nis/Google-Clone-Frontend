import { Progress } from "@/components/ui/progress";

import { convertFileSize } from "@/lib/utils";

export const Storage = ({ used = 0 }: { used: number }) => {
  // const percentage = calculatePercentage(used);

  return (
    <div className={"flex flex-col w-full gap-2"}>
      <div className={"flex w-full"}>
        <p className={"text-sm"}>{"Available Storage"}</p>
      </div>
      <div className={"w-full"}>
        <Progress value={30} className={"w-full"} />
      </div>
      <div className={"flex"}>
        <div className={"text-sm font-semibold text-light-100"}>
          {used ? convertFileSize(used) : "2GB"} {"/ 2GB\r"}
        </div>
      </div>
    </div>
  );
};
