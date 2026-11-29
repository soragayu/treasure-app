import { Shippori_Mincho } from "next/font/google";
import localFont from "next/font/local"

export const mincho = Shippori_Mincho({
    weight: ['400', '700'],
    subsets: ['latin'],
});

export const dseg = localFont({
    src: '../fonts/DSEG7Classic-Bold.woff2',
})

export const dseg14 = localFont({
    src: '../fonts/DSEG14Classic-BoldItalic.woff2',
})