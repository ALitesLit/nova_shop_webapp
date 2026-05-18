import { useState, useCallback, useEffect, SyntheticEvent } from "react";
import InfiniteScroll from 'react-infinite-scroll-component';

import { fetchAllCards, fetchSearchResult } from "../../service/api/cards";

import ItemCard from "../Card/ItemCard";

import "./style.scss";

const countPage = 8;


const ItemsList = ({ valueSearch, itemList, sort }: { valueSearch?: string | null, itemList?: [] | null, sort?: number | null }) => {
    const [items, setItems] = useState<any[]>([]);
    const [hasMore, setHasMore] = useState<boolean>(true);
    const [page, setPage] = useState<number>(0);


    const fetchItems = useCallback(
        async () => {
            try {
                const data: any[] = await fetchAllCards(page, countPage);

                setItems(prev => [...prev, ...data]);
                setPage(prev => prev + 1);
                
                if (data.length === 0) {
                    setHasMore(false);
                }
            } catch (error) {
                console.log(error);
            }
        }, [ itemList, page ]
    )


    useEffect(
        () => {
            if (itemList) {
                setItems(itemList);
            }
        }, [ itemList ]
    )


    const fetchSearch = useCallback(
        async () => {
            try {
                const data = await fetchSearchResult(valueSearch, sort ? sort as number : 0, page, countPage);

                setItems(prev => [...prev, ...data]);
                setPage(prev => prev + 1);
                
                if (data.length === 0) {
                    setHasMore(false);
                }
            } catch (error) {
                console.log(error)
            }
        }, [ valueSearch, itemList, page ]
    )


    useEffect(
        () => {
            setPage(0);
            setHasMore(true);
            setItems([]);

            if (typeof valueSearch == "string") {
                fetchSearch();
            } else {
                fetchItems();
            }
        }, [ valueSearch, sort ]
    )


    return (
        <div className="item__list">
            {
                itemList?.length ? (
                    items.length ? (
                        items.map(
                            (i, index) => <ItemCard card={i} key={index} />
                        )
                    ) : (
                            <p>Не найденно</p>
                        )
                ) : (
                    <InfiniteScroll
                        dataLength={items.length}
                        next={typeof valueSearch == "string" ? fetchSearch : fetchItems}
                        hasMore={hasMore}
                        loader={<span className="loader" />}
                        endMessage={<p>Вы долистали до конца!</p>}
                    >
                        {
                            items.length ? (
                                items.map(
                                    (i, index) => <ItemCard card={i} key={index} />
                                )
                            ) : (
                                <p>Не найденно</p>
                            )
                        }
                    </InfiniteScroll>
                )
            }
        </div>
    )
}

export default ItemsList;