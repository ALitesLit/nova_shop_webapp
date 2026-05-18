import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Footer from "../../components/Footer/footer";
import ItemsList from "../../components/Items/ItemList";
import SearchEntry from "../../components/Search/SearchEntry";
import SortPopap from "../../components/Popaps/SortPopap/sort";
import getSort from "../../service/getSort";

import "./style.scss";


const Search = () => {
    const { value, sort } = useParams<string>();

    const navigate = useNavigate();

    const [valueSearch, setValue] = useState<string>("");
    const [sortPopap, showSortPopap] = useState<boolean>(false);
    const [sortMode, setSort] = useState<number>(0);


    useEffect(
        () => {
            setValue(value as string);
        }, [ value ]
    );
    

    return(
        <>
            <main className="search__page">
                <section className="search_section">
                    <div className="search">
                        <SearchEntry 
                            value={valueSearch}
                            setValue={setValue}
                            onSearch={() => navigate(`/search/${valueSearch ? valueSearch : ""}`)}
                        />
                    </div>
                </section>

                <section>
                    <p className="search__result">{typeof value !== "string" ? "Начните поиск!" : `Результаты поиска по запросу ${value}:`}</p>
                    
                    <div className = "search__navigate-group">
                        <button className="element-no-active">Фильтры</button>
                        <button onClick={() => showSortPopap(true)}>Сортировка:<br />{getSort(sortMode)}</button>
                    </div>
                </section>

                <section>
                    <ItemsList valueSearch={value} sort={sortMode} />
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

export default Search;