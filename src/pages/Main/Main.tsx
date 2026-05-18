import { useState } from "react";

import Footer from "../../components/Footer/footer";
import ItemsList from "../../components/Items/ItemList";
import BigCategoryPopap from "../../components/Popaps/Category/BigCategory/bigCategoruPopap";
import Adds from "./Components/Adds/adds";

import "./style.scss";

const Main = () => {
    const [categoryPopap, showCategoryPopap] = useState<boolean>(false);


    return (
        <>
            <main className="main__page">
                <section>
                    <Adds />
                </section>

                <section>
                    <button className="main__page-catalog" onClick={
                        () => showCategoryPopap(true)
                    }>
                        Каталог
                    </button>
                </section>

                <section>
                    <ItemsList />
                </section>

                <BigCategoryPopap 
                    popap = {categoryPopap}
                    setPopap = {showCategoryPopap}
                />
            </main>
        
            <Footer />
        </>
    )
}

export default Main;