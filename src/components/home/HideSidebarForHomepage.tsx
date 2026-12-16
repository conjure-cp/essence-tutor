"use client";

import { useSearchParams } from "next/navigation";
// removes the left toolbar when the homepage is being displayed
export default function hideSidebarForHomepage ({ children}: { children: React.ReactNode}) {
    const constraints = useSearchParams();
    // if we ARE on the homepage
    if (constraints.toString() === "") {
        // then don't display the sidebar here
        return null;
    }
    return <>{children}</>;
}