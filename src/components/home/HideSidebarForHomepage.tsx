"use client";

import { useSearchParams } from "next/navigation";
import { usePathname } from "next/navigation";
// removes the left toolbar when the homepage is being displayed
export default function hideSidebarForHomepage ({ children}: { children: React.ReactNode}) {
    const constraints = useSearchParams();
    // path = makes sure that we're only on the homepage, otherwise this would apply to Help too
    const path = usePathname();
    // if we ARE on the homepage
    if (constraints.toString() === "" && path === "/") {
        // then don't display the sidebar here
        return null;
    }
    return <>{children}</>;
}