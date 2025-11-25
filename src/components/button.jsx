function ColorButton({color, setColor, textColor}) {
    return (
        <div onClick={() => setColor(color)}>
            <button
                className="text-white rounded-3xl px-4 py-1.5 text-lg my-2.5 shadow-lg"
                style={{
                    cursor: "pointer",
                    backgroundColor: color,
                    color: textColor
                }}
            >
                {color}
            </button>
        </div>
    );
}

export default ColorButton;
