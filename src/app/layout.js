import "@fontsource-variable/manrope";
import "@fontsource/playfair-display/400.css";
import "@fontsource/playfair-display/500.css";
import "./globals.css";
import { ProductsProvider } from "./context/ProductsContext";
import { CartProvider } from "./context/CartContext";
import CartDrawer from "./components/Cart.Drawer";
import Preloader from "./components/Pre Loader";
import Toast from "./components/Toast";




export const metadata = {
  title: "Zonix Classic",
  description: "Neat fits for campus. Order online, pay by bank transfer.",
};

export default function RootLayout({ children }) {
  return (
       <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var t=localStorage.getItem("zonix_theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){}',
          }}
        />
      </head>
            <body>
        <ProductsProvider>
          <CartProvider>
            <Preloader />
            {children}
            <CartDrawer />
            <Toast />
          </CartProvider>
        </ProductsProvider>
      </body>
    </html>
  );
}