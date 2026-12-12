function TatreezDivider() {

    const pattern = [
        1, 2, 3, 4, 5, 6, 7, 8,
        9, 10, 11, 12, 13, 14, 15
    ]

    return (
        <div
            aria-hidden="true"
            className="w-full flex justify-center items-center gap-2 md:gap-4 py-5 my-8 border-y border-[#D8CBB2]"
        >

            {pattern.map((item, index) => (

                <div
                    key={item}
                    className={`w-3 h-3 md:w-5 md:h-5 rotate-45 border-2 flex items-center justify-center ${
                        index % 2 === 0
                            ? 'border-[#1E3524]'
                            : 'border-[#8C6D46]'
                    }`}
                >

                    <div
                        className={`w-1 h-1 md:w-2 md:h-2 ${
                            index % 2 === 0
                                ? 'bg-[#8C6D46]'
                                : 'bg-[#1E3524]'
                        }`}
                    ></div>

                </div>

            ))}

        </div>
    )
}

export default TatreezDivider