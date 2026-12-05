import Image from "next/image";
export default function Hint() {
    return (
        <div className="w-full h-screen flex items-center justify-center">
            <Image src="/hint.jpg" alt="hint" width={1536} height={2752} />
        </div>
    )
}