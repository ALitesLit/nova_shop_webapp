import "./style.scss";

import nova_black from "../../../../assets/svg/nova_black.svg";

const Adds = () => {
    return (
        <div className="adds-content">
            <div className="empty-adds">
                <p>Место для вашей рекламы</p>

                <img src = {nova_black} />

                <a href="/banner">
                    <button>ПОДРОБНЕЙ</button>
                </a>
            </div>
        </div>
    )
}

export default Adds;