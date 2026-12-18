import { cn } from "@/lib/utils";

export function GridBackground({ children }: { children: React.ReactNode }) {
  return (
    // <div
    //   aria-hidden
    //   className="absolute inset-0 pointer-events-none bg-white dark:bg-black bg-grid-black dark:bg-grid-white"
    // >
    //   <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,transparent_10%,black_80%)]" />
    // </div>

    <div className="relative flex h-[50rem] w-full items-center justify-center">
      <div
        className={cn(
          "absolute inset-0 pointer-events-none",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
          "[mask-image:radial-gradient(ellipse_70%_65%_at_50%_50%,black_30%,transparent_100%)]",
        )}
      />
      {/* Radial gradient for the container to give a faded look */}
      {/* <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"></div> */}
      {children}
    </div>
  );
}
