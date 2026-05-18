import { useCallback, useEffect, useState } from "react"

import Popap from "../../Popap/index";
import { fetchSellerLink } from "../../../../service/api/seller";

import "./style.scss";

const SellerLinkPopap = ({ setPopap, popap, sellerId }: { setPopap: Function, popap: boolean, sellerId: string }) => {
    const [link, setLink] = useState<any>();

    const getSellerLink = useCallback(
        async () => {
            try {
                const data = await fetchSellerLink(sellerId);

                setLink(data);
            } catch (error) {
                console.log(error)
            }
        }, [ sellerId ]
    )


    useEffect(
        () => {
            getSellerLink()
        }, [sellerId]
    )


    return (
        <Popap
            popap={popap}
            setPopap={setPopap}
        >
            <div className="seller__link-wrapper">
                <p>Номер телефона: {link?.phone}</p>
                <p>Эл. почта: {link?.email}</p>

                <p>{link?.linkChanel}</p>
                <p>{link?.whatsapp}</p>
                <p>{link?.site}</p>

                <div className="seller__link-links">
                    <a className={`${!link?.linkChanel && "unactive"}`} href={`${link?.linkChanel && link?.linkChanel}`}>
                        <button className={`${!link?.linkChanel && "unactive"}`}></button>
                    </a>

                    <a className={`${!link?.site && "unactive"}`} href={`${link?.site && link?.site}`}>
                        <button className={`${!link?.site && "unactive"}`}></button>
                    </a>

                    <a className={`${!link?.whatsapp && "unactive"}`} href={`${link?.whatsapp && link?.whatsapp}`}>
                        <button className={`${!link?.whatsapp && "unactive"}`}></button>
                    </a>
                </div>
            </div>
        </Popap>
    )
}

export default SellerLinkPopap;