import { useCallback, useEffect, useState } from "react";

import Popap from "../../Popap";
import { fetchCategory } from "../../../../service/api/category";

import "../BigCategory/style.scss";

const CategoryPopap = ({ setPopap, popap, bigCategory, back }: { setPopap: Function, popap: boolean, bigCategory: any, back: Function }) => {
    const [category, setCategory] = useState([]);

    const getCategory = useCallback(
        async () => {
            const data = await fetchCategory(bigCategory?.id);

            setCategory(data);
        }, [ bigCategory?.id ]
    )

    useEffect(
        () => {
            if (bigCategory) {
                getCategory();
            }
        }, [ bigCategory ]
    )

    return (
        <Popap
            popap={popap}
            setPopap={setPopap}
        >
            <div className = "catalog-wrapper">
                <p className = "catalog-header-category">{bigCategory?.name}</p>

                <ul>
                        {
                            category.length ? (
                                category.map(
                                    ( i: any ) => <li key={i?.id}>{i?.name}</li>
                                )
                            ) : (
                                <>
                                
                                </>
                            )   
                        }
                </ul>
            </div>
        </Popap>
    )
}

export default CategoryPopap;