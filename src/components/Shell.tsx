import { Cog6ToothIcon, FolderIcon, HomeIcon } from "@heroicons/react/24/outline";
import LogoSvg from "../assets/logo.svg?react";
import { tw } from "../utils/tw";

type ShellProps = {
  children: React.ReactNode;
};

const navigation = [
  { name: "Dashboard", href: "/", icon: HomeIcon, current: false },
  { name: "Projects", href: "/projects", icon: FolderIcon, current: false },
  { name: "Settings", href: "/settings", icon: Cog6ToothIcon, current: true },
];

export const Shell = ({ children }: ShellProps) => {
  return (
    <div className="flex flex-row w-full min-h-screen">
      <div className="bg-clay-800 w-72 flex flex-col fixed h-full inset-0">
        <div className="flex grow flex-col gap-y-8 overflow-y-auto border-r border-clay-700/50 px-6 pt-6">
          <div className="flex h-12 shrink-0 items-center">
            <LogoSvg className="max-h-full" />
          </div>
          <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-7">
              <li>
                <ul role="list" className="flex flex-1 flex-col gap-y-7">
                  <li>
                    <ul role="list" className="-mx-2 space-y-1">
                      {navigation.map((item) => (
                        <li key={item.name}>
                          <a
                            href={item.href}
                            className={tw(
                              item.current
                                ? "bg-clay-400/20 text-clay-100"
                                : "text-clay-400 hover:bg-clay-400/5 hover:text-clay-300",
                              "group flex gap-x-3 rounded-sm p-3 text-sm/6 font-semibold transition-colors duration-200",
                            )}
                          >
                            <item.icon
                              aria-hidden="true"
                              className={tw(
                                item.current
                                  ? "text-clay-100"
                                  : "text-clay-400 group-hover:text-clay-300",
                                "size-6 shrink-0",
                              )}
                            />
                            {item.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </li>
                </ul>
              </li>
              <li className="-mx-6 mt-auto">
                <a
                  href="#"
                  className="flex items-center gap-x-3 px-6 py-5 text-sm/6 font-normal text-white hover:bg-white/5"
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-full bg-clay-600 text-clay-300 border border-clay-400 text-md font-semibold">
                    AM
                  </div>
                  <span className="sr-only">Your profile</span>
                  <span aria-hidden="true">Alex Martin</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <main className="pl-72 w-full">{children}</main>
    </div>
  );
};
