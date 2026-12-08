import { HTMLAttributes } from "react"
import { twMerge } from "tailwind-merge"

type MainComponentProps = HTMLAttributes<HTMLDivElement> & {
    children: React.ReactNode
}

export const MainComponent = ({ children, className }: MainComponentProps) => {
    return (
        <main className={twMerge(`mx-auto flex w-full max-w-6xl flex-col px-5 py-12`, className)}>
            {children}
        </main>
    )
}