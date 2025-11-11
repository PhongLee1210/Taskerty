import { ComponentProps } from "react";

export function AppLogo(props: ComponentProps<"div">) {
  return (
    <div className="text-black font-medium text-sm" {...props}>
      Taskerty
    </div>
  );
}
