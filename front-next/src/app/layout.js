import "../assets/css/index.css";
import "react-phone-number-input/style.css";

import { AuthProvider } from "../contexts/AuthContext.jsx";
import { Header } from "../components/layouts/Header.jsx";
import { Categories } from "../components/layouts/Categories.jsx";
import { Footer } from "../components/layouts/Footer.jsx";

export const metadata = {
    title: "Marchantiq",
    description: "Antiquités, objets anciens et pièces de collection"
};

export default function RootLayout({ children }) {
    return (
        <html lang="fr">
            <head>
                <link
                    href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
                    rel="stylesheet"
                />

                <link
                    rel="stylesheet"
                    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
                />
            </head>

            <body>
                <AuthProvider>
                    <div className="app">

                        <Header />

                        <main>
                            <aside>
                                <Categories />
                            </aside>

                            {children}
                        </main>

                        <Footer />

                    </div>
                </AuthProvider>
            </body>
        </html>
    );
}