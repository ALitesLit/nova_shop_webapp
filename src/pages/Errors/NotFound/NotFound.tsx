import Footer from "../../../components/Footer/footer";

import "./style.scss";

const NotFound = () => {
    return (
        <>
            <main className="not__found">
                <div className="not__found-content">
                    <h1>404</h1>
                    <p>Мы искали вдоль и поперёк, но ничего не нашли(</p>
                </div>
            </main>

            <Footer />
        </>
    )
}


export default NotFound;