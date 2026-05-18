import { useNavigate } from "react-router-dom";

import "./style.scss";

import novaShopIcon from "../../assets/img/nova_white_traspend.png";
import search from "../../assets/img/search.png";
import home from "../../assets/img/home.png";
import favourite from "../../assets/img/favourite-white.png";
import accaunt from "../../assets/img/account.png";

const Footer = () => {
    const authUser = JSON.parse(sessionStorage.getItem("authUser") as string);

    const navigate = useNavigate();

   return (
        <footer className="footer">
            <div className="footer-content">
                <a href="/nova">
                    <img src = {novaShopIcon} />
                </a>

                <a href="/search/">
                    <img src = {search} />
                </a>

                <a href="/">
                    <img src = {home} />
                </a>

                <a href="/favorite">
                    <img src = {favourite} />
                </a>

                <a href={authUser?.role == "ROLE_SELLER" ? `/seller/${authUser?.userId}` : "/profile"}>
                    <img src = {accaunt} />
                </a>
            </div>
        </footer>
   )
}

export default Footer;