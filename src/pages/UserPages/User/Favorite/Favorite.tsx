import { useCallback, useEffect, useState } from "react";

import Footer from "../../../../components/Footer/footer";
import { fetchCardsFavorute } from "../../../../service/api/cards";
import ItemsList from "../../../../components/Items/ItemList";
import SearchEntry from "../../../../components/Search/SearchEntry";
import SortPopap from "../../../../components/Popaps/SortPopap/sort";
import getSort from "../../../../service/getSort";


const Favorite = () => {
    const [ valueSearch, setValue ] = useState<string>("");
    const [ sortPopap, showSortPopap ] = useState<boolean>(false);
    const [ sortMode, setSort ] = useState<number>(0);
    const [ listCard, setListCard ] = useState<[]>([]);


    const getCardsFavorite = useCallback(
        async () => {
            try {
                const data = await fetchCardsFavorute();

                setListCard(data);
            } catch (error) {
                console.log(error);
            }
        }, []
    )


    useEffect(
        () => {
            getCardsFavorite();
        }, []
    )


    return (
        <>
            <main className="favorite__page">
                <section className="search_section">
                    <div className="search">
                        <SearchEntry
                            value={valueSearch}
                            setValue={setValue}
                        />
                    </div>
                </section>

                <section>
                    <p className="search__result">{typeof valueSearch !== "string" ? "Начните поиск!" : `Результаты поиска по запросу ${valueSearch}:`}</p>
                    
                    <div className = "search__navigate-group">
                        <button className="element-no-active">Фильтры</button>
                        <button onClick={() => showSortPopap(true)}>Сортировка:<br />{getSort(sortMode)}</button>
                    </div>
                </section>

                <section>
                    <ItemsList valueSearch={valueSearch} sort={sortMode} itemList={listCard} />
                </section>
            </main>

            <SortPopap
                sort={sortMode}
                setSort={setSort}
                popap={sortPopap}
                setPopap={showSortPopap}
            />

            <Footer />
        </>
    )
}


export default Favorite;