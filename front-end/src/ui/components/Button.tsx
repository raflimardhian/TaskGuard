type Props = React.ButtonHTMLAttributes<HTMLButtonElement>

export function Button({ children, ...props }: Props) {
  return (
    <button
      {...props}
      className="rounded-md bg-black px-4 py-2 text-white hover:opacity-90 cursor-pointer"
    >
      {children}
    </button>
  )
}
