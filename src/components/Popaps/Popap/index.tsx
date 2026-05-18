import "./style.scss";

const Popap = ({ popap, setPopap, children, maxWidth, onClose }: { popap: boolean, setPopap: Function, children?: any | null, maxWidth?: string | null, onClose?: Function | null }) => {
    const close = () => {
        setPopap(false);
        
        if (typeof onClose === "function") {
            onClose();
        }
    }

    return (
        <div
            className={popap ? "popap active" : "popap"}
            onClick={close}
        >
            <div
                className="popap-wrapper"
                style={maxWidth ? { maxWidth: `${maxWidth}` } : { maxWidth: "600px" }}
                onClick={(e) => e.stopPropagation()}
            >
                <button className="popap-close" onClick={() => close()}>
                    {/* Закрыть */}
                </button>
                <div className="popap-content">{children}</div>
            </div>
        </div>
    )
}

export default Popap;