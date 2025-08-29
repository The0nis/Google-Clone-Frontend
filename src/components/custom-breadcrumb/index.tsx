import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import React from "react";

export interface BreadcrumbPath {
  name: string;
  path: string;
}

interface CustomBreadcrumbProps {
  paths: BreadcrumbPath[];
}

const CustomBreadcrumb: React.FC<CustomBreadcrumbProps> = ({ paths }) => {
  return (
    <div className={"bg-background mb-5 h-10 flex items-end"}>
      <Breadcrumb>
        <BreadcrumbList>
          {paths.map((breadcrumb, index) => (
            <React.Fragment key={index}>
              <BreadcrumbItem>
                {index === paths.length - 1 ? (
                  <BreadcrumbPage>{breadcrumb.name}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={breadcrumb.path}>
                    {breadcrumb.name}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {index < paths.length - 1 && <BreadcrumbSeparator />}
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
};

export default CustomBreadcrumb;
