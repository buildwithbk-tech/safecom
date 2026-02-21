"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const Tabs = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn("w-full", className)}
        {...props}
    />
));
Tabs.displayName = "Tabs";

const TabsList = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground",
            className
        )}
        {...props}
    />
));
TabsList.displayName = "TabsList";

interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    value: string;
    activeValue?: string;
    onValueChange?: (value: string) => void;
}

const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
    ({ className, value, activeValue, onValueChange, onClick, ...props }, ref) => {
        const isActive = value === activeValue;
        return (
            <button
                ref={ref}
                type="button"
                className={cn(
                    "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                    isActive
                        ? "bg-background text-foreground shadow-sm"
                        : "hover:bg-background/50 hover:text-foreground",
                    className
                )}
                onClick={(e) => {
                    onValueChange?.(value);
                    onClick?.(e);
                }}
                {...props}
            />
        );
    }
);
TabsTrigger.displayName = "TabsTrigger";

interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
    value: string;
    activeValue?: string;
}

const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
    ({ className, value, activeValue, children, ...props }, ref) => {
        if (value !== activeValue) return null;
        return (
            <div
                ref={ref}
                className={cn(
                    "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    className
                )}
                {...props}
            >
                {children}
            </div>
        );
    }
);
TabsContent.displayName = "TabsContent";

// Helper component to manage state easily if needed, or user can manage state.
// Let's create a managed version for simplicity in usage.
const TabsContext = React.createContext<{
    value: string;
    onValueChange: (value: string) => void;
} | null>(null);

const ManagedTabs = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & { defaultValue: string }
>(({ defaultValue, children, ...props }, ref) => {
    const [value, setValue] = React.useState(defaultValue);
    return (
        <TabsContext.Provider value={{ value, onValueChange: setValue }}>
            <Tabs ref={ref} {...props}>
                {children}
            </Tabs>
        </TabsContext.Provider>
    );
});
ManagedTabs.displayName = "ManagedTabs";

const ManagedTabsTrigger = React.forwardRef<HTMLButtonElement, Omit<TabsTriggerProps, 'activeValue' | 'onValueChange'>>(
    ({ value, ...props }, ref) => {
        const context = React.useContext(TabsContext);
        if (!context) throw new Error("TabsTrigger must be used within ManagedTabs");
        return (
            <TabsTrigger
                ref={ref}
                value={value}
                activeValue={context.value}
                onValueChange={context.onValueChange}
                {...props}
            />
        );
    }
);
ManagedTabsTrigger.displayName = "ManagedTabsTrigger";

const ManagedTabsContent = React.forwardRef<HTMLDivElement, Omit<TabsContentProps, 'activeValue'>>(
    ({ value, ...props }, ref) => {
        const context = React.useContext(TabsContext);
        if (!context) throw new Error("TabsContent must be used within ManagedTabs");
        return (
            <TabsContent
                ref={ref}
                value={value}
                activeValue={context.value}
                {...props}
            />
        );
    }
);
ManagedTabsContent.displayName = "ManagedTabsContent";

export {
    ManagedTabs as Tabs,
    TabsList,
    ManagedTabsTrigger as TabsTrigger,
    ManagedTabsContent as TabsContent
};
