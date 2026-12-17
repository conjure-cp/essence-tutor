"use client";

// displays the homepage when the url search params are empty
import { useSearchParams } from "next/navigation";
export default function DisplayForHomepage({ children}: {children: React.ReactNode}) {
    const constraints = useSearchParams();
    // if we're not on the homepage (since every other page )
    if (constraints.toString() !== "") {
        // then don't display the home page stuff. 
        return null;
    }

    return <>{children}</>;
}