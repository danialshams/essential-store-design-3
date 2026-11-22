import type {Metadata,Viewport} from "next";
import "./model.css";
import "./home.css";
import "./product-story.css";
export const metadata:Metadata={title:"AETHER — Premium Digital Atelier",description:"فروشگاه پرمیوم AETHER، محصولات منتخب و تجربه سه‌بعدی ۳۶۰ درجه.",robots:{index:false,follow:false}};
export const viewport:Viewport={width:"device-width",initialScale:1,themeColor:"#11151B"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="fa" dir="rtl"><head>
<link rel="preload" as="image" href="/images/airpods-poster-mobile.webp" media="(max-width:760px)" fetchPriority="high"/>
<link rel="preload" as="image" href="/images/airpods-poster-desktop.webp" media="(min-width:761px)" fetchPriority="high"/>
</head><body>{children}</body></html>}
