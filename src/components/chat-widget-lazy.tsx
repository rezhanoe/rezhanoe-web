"use client";
import dynamic from "next/dynamic";

// The widget is fixed-position, so loading it after hydration keeps it out of the first bundle without layout shift.
export const ChatWidgetLazy = dynamic(() => import("./chat-widget").then((m) => m.ChatWidget), { ssr: false });
